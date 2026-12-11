import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  computed,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import {
  EMOJI_BY_CHAR,
  EMOJI_GROUPS,
  Emoji,
  EmojiCategoryId,
  SKIN_TONES,
  SkinTone,
  TONE_SWATCH,
  applyTone,
  stripTone,
} from './emoji-picker.data';

/** Colunas da grade. Vale para o CSS E para a navegação por setas — mudar uma sem
 * a outra faz a seta "para baixo" pular para o emoji errado. */
const COLUMNS = 8;

const RECENTS_KEY = 'epogram:emoji-recents';
/** Três fileiras cheias: o suficiente para o hábito, pouco para virar arquivo. */
const RECENTS_LIMIT = 24;

/** Teto da busca — a lista é rolável, mas 8 telas de resultado não ajudam ninguém. */
const SEARCH_LIMIT = 96;

/** O que a grade desenha: já com o tom aplicado, porque é o caractere que será inserido. */
interface EmojiView {
  readonly char: string;
  readonly name: string;
}

/** Acentos fora, caixa baixa: quem digita "coracao" quer achar "coração". */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function readRecents(): string[] {
  // localStorage lança em modo restrito, e o JSON pode ter sido corrompido por
  // uma versão anterior: nenhum dos dois pode derrubar o seletor.
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RECENTS_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function writeRecents(chars: readonly string[]): void {
  try {
    localStorage.setItem(RECENTS_KEY, JSON.stringify(chars));
  } catch {
    // Sem histórico é um seletor pior, não um seletor quebrado.
  }
}

/**
 * EmojiPicker — seletor de emojis: busca, fita de categorias, grade e a prévia
 * do rodapé. Não é um clone do Base Web; é componente de produto da Epogram,
 * estilizado só com tokens `--bdl-*`.
 *
 * Só escolhe: emite o caractere e pronto. Quem insere no texto, quem decide se
 * fica aberto e quem cuida da superfície (popover, drawer, painel fixo) é o
 * consumidor — é isso que o deixa servir a qualquer campo sem conhecer nenhum.
 *
 * A grade é um alvo só para o teclado (roving tabindex): centenas de emojis como
 * centenas de paradas de Tab deixariam o resto do formulário inalcançável. Setas
 * andam pela grade, Enter escolhe, Esc pede o fechamento a quem abriu.
 *
 * @example
 * ```html
 * <bdl-emoji-picker (emojiSelect)="insert($event)" (closeRequest)="close()" />
 * ```
 */
@Component({
  selector: 'bdl-emoji-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule],
  template: `
    <div
      class="bdl-emoji-picker"
      role="group"
      [attr.aria-label]="'common.emoji.title' | translate"
      (keydown)="onKeydown($event)"
    >
      <div class="bdl-emoji-picker__head">
        <div class="bdl-emoji-picker__search">
          <span class="material-symbols-rounded" aria-hidden="true">search</span>
          <input
            #searchField
            class="bdl-emoji-picker__search-input"
            type="text"
            autocomplete="off"
            [value]="query()"
            [placeholder]="'common.emoji.search' | translate"
            [attr.aria-label]="'common.emoji.search' | translate"
            (input)="onQuery($event)"
            (keydown)="onSearchKeydown($event)"
          />
        </div>

        <!--
          O tom vira uma amostra de cor, não a mão em miniatura: no tamanho do
          botão a mão vira borrão, e o que se compara aqui é a cor. O nome de
          cada tom vai no aria-label, que é o que o leitor de tela anuncia.
        -->
        <div class="bdl-emoji-picker__tone">
          <button
            type="button"
            class="bdl-emoji-picker__tone-toggle"
            [attr.aria-expanded]="isToneOpen()"
            [attr.aria-label]="'common.emoji.tone.label' | translate"
            (click)="isToneOpen.set(!isToneOpen())"
          >
            <span class="bdl-emoji-picker__swatch" [style.background]="swatch(tone())"></span>
          </button>

          @if (isToneOpen()) {
            <div class="bdl-emoji-picker__tone-list">
              @for (option of tones; track option) {
                <button
                  type="button"
                  class="bdl-emoji-picker__tone-option"
                  [class.bdl-emoji-picker__tone-option--active]="tone() === option"
                  [attr.aria-pressed]="tone() === option"
                  [attr.aria-label]="'common.emoji.tone.' + option | translate"
                  (click)="selectTone(option)"
                >
                  <span class="bdl-emoji-picker__swatch" [style.background]="swatch(option)"></span>
                </button>
              }
            </div>
          }
        </div>
      </div>

      <div
        class="bdl-emoji-picker__tabs"
        role="tablist"
        [attr.aria-label]="'common.emoji.categories' | translate"
      >
        @for (tab of tabs; track tab.id; let i = $index) {
          <button
            #tabButton
            type="button"
            role="tab"
            class="bdl-emoji-picker__tab"
            [class.bdl-emoji-picker__tab--active]="category() === tab.id"
            [attr.aria-selected]="category() === tab.id"
            [attr.tabindex]="category() === tab.id ? 0 : -1"
            [attr.aria-label]="'common.emoji.category.' + tab.id | translate"
            (click)="selectCategory(tab.id)"
            (keydown)="onTabKeydown($event, i)"
          >
            <span class="material-symbols-rounded" aria-hidden="true">{{ tab.icon }}</span>
          </button>
        }
      </div>

      <div class="bdl-emoji-picker__panel" role="tabpanel" [attr.aria-labelledby]="sectionId">
        <h3 class="bdl-emoji-picker__section" [id]="sectionId">{{ sectionLabel() | translate }}</h3>

        @if (visible().length) {
          <div class="bdl-emoji-picker__grid" (keydown)="onGridKeydown($event)">
            @for (item of visible(); track item.char; let i = $index) {
              <button
                #emojiButton
                type="button"
                class="bdl-emoji-picker__emoji"
                [attr.tabindex]="activeIndex() === i ? 0 : -1"
                [attr.aria-label]="item.name"
                (click)="pick(item)"
                (focus)="onHover(item, i)"
                (mouseenter)="preview.set(item)"
                (mouseleave)="preview.set(null)"
              >
                {{ item.char }}
              </button>
            }
          </div>
        } @else {
          <p class="bdl-emoji-picker__empty">{{ emptyLabel() | translate }}</p>
        }
      </div>

      <!--
        aria-live off de propósito: o rodapé segue o mouse e o foco, e é o
        aria-label de cada emoji que já anuncia o nome a quem navega por teclado.
        Narrar as duas coisas transformaria a varredura da grade em tagarelice.
      -->
      <p class="bdl-emoji-picker__preview">
        <span class="bdl-emoji-picker__preview-emoji" aria-hidden="true">{{
          preview()?.char ?? '🙂'
        }}</span>
        <span class="bdl-emoji-picker__preview-name">
          @if (preview(); as current) {
            {{ current.name }}
          } @else {
            {{ 'common.emoji.prompt' | translate }}
          }
        </span>
      </p>
    </div>
  `,
  styleUrl: './emoji-picker.component.scss',
})
export class EmojiPicker {
  /** O caractere pronto para inserir — já com o tom de pele escolhido. */
  readonly emojiSelect = output<string>();
  /** Esc: quem abriu é que fecha e devolve o foco ao campo. */
  readonly closeRequest = output<void>();

  protected readonly tones = SKIN_TONES;
  protected readonly tabs = [
    { id: 'recent' as const, icon: 'history' },
    ...EMOJI_GROUPS.map((group) => ({ id: group.id, icon: group.icon })),
  ];

  protected readonly sectionId = `bdl-emoji-section-${nextId()}`;

  protected readonly query = signal('');
  protected readonly category = signal<EmojiCategoryId>('smileys');
  protected readonly tone = signal<SkinTone>('default');
  protected readonly isToneOpen = signal(false);
  protected readonly preview = signal<EmojiView | null>(null);
  protected readonly recents = signal<readonly string[]>(readRecents());
  /** Qual emoji leva o Tab. Anda com as setas; não é seleção, é ponto de entrada. */
  protected readonly activeIndex = signal(0);

  private readonly searchField = viewChild.required<ElementRef<HTMLInputElement>>('searchField');
  private readonly emojiButtons = viewChildren<ElementRef<HTMLButtonElement>>('emojiButton');
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  protected readonly visible = computed<EmojiView[]>(() => {
    const term = normalize(this.query().trim());
    if (term) return this.searchAll(term);
    if (this.category() === 'recent') return this.recentViews();

    const group = EMOJI_GROUPS.find((item) => item.id === this.category());
    return (group?.emojis ?? []).map((emoji) => this.toView(emoji));
  });

  protected readonly sectionLabel = computed(() =>
    this.query().trim()
      ? 'common.emoji.results'
      : `common.emoji.category.${this.category()}`,
  );

  /** Vazio por busca sem resultado e vazio por ainda não ter recentes não são a
   * mesma notícia: um pede outro termo, o outro pede um primeiro emoji. */
  protected readonly emptyLabel = computed(() =>
    this.query().trim() ? 'common.emoji.empty' : 'common.emoji.noRecents',
  );

  /** O foco cai na busca ao abrir: digitar é o caminho mais curto até um emoji. */
  constructor() {
    afterNextRender(() => this.searchField().nativeElement.focus());
  }

  protected swatch(tone: SkinTone): string {
    return TONE_SWATCH[tone];
  }

  protected selectTone(tone: SkinTone): void {
    this.tone.set(tone);
    this.isToneOpen.set(false);
  }

  protected selectCategory(id: EmojiCategoryId): void {
    // A busca vale sobre tudo; escolher uma aba é dizer "quero olhar esta lista".
    this.query.set('');
    this.category.set(id);
    this.activeIndex.set(0);
    this.preview.set(null);
  }

  protected onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.activeIndex.set(0);
    this.preview.set(null);
  }

  protected onHover(item: EmojiView, index: number): void {
    this.preview.set(item);
    this.activeIndex.set(index);
  }

  protected pick(item: EmojiView): void {
    this.emojiSelect.emit(item.char);
    this.pushRecent(item.char);
  }

  /* ── Teclado ────────────────────────────────────────────────────────────── */

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    // Uma camada por vez: com a paleta de tons aberta, Esc fecha só ela.
    if (this.isToneOpen()) {
      this.isToneOpen.set(false);
      return;
    }
    this.closeRequest.emit();
  }

  protected onSearchKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowDown' && event.key !== 'Enter') return;
    event.preventDefault();
    this.focusEmoji(0);
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;

    event.preventDefault();
    // Circular: a fita é curta e emenda como um carrossel, que é o que o padrão
    // WAI-ARIA de tablist espera.
    const next = (index + step + this.tabs.length) % this.tabs.length;
    this.selectCategory(this.tabs[next].id);
    this.tabButtons()[next]?.nativeElement.focus();
  }

  protected onGridKeydown(event: KeyboardEvent): void {
    const total = this.visible().length;
    const current = this.activeIndex();

    const target = ((): number | null => {
      switch (event.key) {
        case 'ArrowRight':
          return current + 1;
        case 'ArrowLeft':
          return current - 1;
        case 'ArrowDown':
          return current + COLUMNS;
        case 'ArrowUp':
          return current - COLUMNS;
        case 'Home':
          return 0;
        case 'End':
          return total - 1;
        default:
          return null;
      }
    })();

    if (target === null) return;
    event.preventDefault();

    // Subir da primeira fileira devolve o foco à busca — é de onde se veio.
    if (target < 0 && event.key === 'ArrowUp') {
      this.searchField().nativeElement.focus();
      return;
    }
    this.focusEmoji(Math.max(0, Math.min(target, total - 1)));
  }

  private focusEmoji(index: number): void {
    const buttons = this.emojiButtons();
    if (!buttons.length) return;

    const clamped = Math.max(0, Math.min(index, buttons.length - 1));
    this.activeIndex.set(clamped);
    buttons[clamped].nativeElement.focus();
  }

  /* ── Listas ─────────────────────────────────────────────────────────────── */

  private toView(emoji: Emoji): EmojiView {
    return { char: applyTone(emoji, this.tone()), name: emoji.name };
  }

  private recentViews(): EmojiView[] {
    return this.recents().map((char) => ({
      // O recente foi salvo COM o tom; o nome vem do verbete neutro.
      char,
      name: EMOJI_BY_CHAR.get(stripTone(char))?.name ?? char,
    }));
  }

  /**
   * O mesmo emoji aparece em mais de uma categoria de propósito (🔥 é natureza e
   * é símbolo), e a busca varre todas: sem o `seen`, "fogo" traria o caractere
   * repetido — e caractere repetido é chave repetida no `@for`, que o Angular
   * rejeita em tempo de execução.
   */
  private searchAll(term: string): EmojiView[] {
    const found: EmojiView[] = [];
    const seen = new Set<string>();

    for (const group of EMOJI_GROUPS) {
      for (const emoji of group.emojis) {
        const matches =
          normalize(emoji.name).includes(term) ||
          (emoji.keywords?.some((word) => normalize(word).includes(term)) ?? false);

        if (!matches) continue;

        const view = this.toView(emoji);
        if (seen.has(view.char)) continue;

        seen.add(view.char);
        found.push(view);
        if (found.length === SEARCH_LIMIT) return found;
      }
    }

    return found;
  }

  private pushRecent(char: string): void {
    const next = [char, ...this.recents().filter((item) => item !== char)].slice(0, RECENTS_LIMIT);
    this.recents.set(next);
    writeRecents(next);
  }
}

/** Ids únicos por instância: dois seletores na mesma página não podem colidir. */
let idCounter = 0;
function nextId(): number {
  return ++idCounter;
}
