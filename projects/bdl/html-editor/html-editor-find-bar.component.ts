import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { nextId } from './html-editor.utils';
import { TEXT_BLOCK_SELECTOR } from './html-editor.selection';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

interface HighlightRegistryLike {
  set(name: string, value: unknown): void;
  delete(name: string): void;
}
type HighlightCtor = new (...ranges: Range[]) => unknown;

/** CSS Custom Highlight API: pinta as ocorrências sem mexer no DOM nem na seleção (o foco fica no campo de busca). */
function highlightApi(): { registry: HighlightRegistryLike; Highlight: HighlightCtor } | null {
  const g = globalThis as unknown as { CSS?: { highlights?: HighlightRegistryLike }; Highlight?: HighlightCtor };
  return g.CSS?.highlights && g.Highlight ? { registry: g.CSS.highlights, Highlight: g.Highlight } : null;
}

const ALL = 'bdl-he-find';
const CURRENT = 'bdl-he-find-current';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Localizar e substituir, numa barra sob as ferramentas (e não numa janela por cima do texto: a ocorrência
 * precisa ficar à vista). A busca atravessa negrito, link e afins — o texto é lido por bloco, não por nó.
 */
@Component({
  selector: 'bdl-he-find-bar',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="bdl-he-find" role="search" [attr.aria-label]="'editor.localizarSubstituir' | translate" (keydown.escape)="onEscape($event)">
      <div class="bdl-he-find__group">
        <label class="bdl-he-sr-only" [for]="ids.find">{{ 'editor.localizar' | translate }}</label>
        <input
          #findInput
          class="bdl-he-find__input"
          type="text"
          [placeholder]="'editor.localizar' | translate"
          autocomplete="off"
          [id]="ids.find"
          [value]="query()"
          (input)="onQuery($event)"
          (keydown.enter)="onEnter($event)"
        />
        <span class="bdl-he-find__count" aria-live="polite">{{ counter() }}</span>
        <button type="button" class="bdl-he-find__btn" [attr.aria-label]="'common.previous' | translate" [disabled]="!total()" (click)="step(-1)">
          <span class="material-symbols-rounded" aria-hidden="true">keyboard_arrow_up</span>
        </button>
        <button type="button" class="bdl-he-find__btn" [attr.aria-label]="'common.nextPage' | translate" [disabled]="!total()" (click)="step(1)">
          <span class="material-symbols-rounded" aria-hidden="true">keyboard_arrow_down</span>
        </button>
      </div>
      <div class="bdl-he-find__group">
        <label class="bdl-he-sr-only" [for]="ids.replace">{{ 'editor.substituirPor' | translate }}</label>
        <input
          class="bdl-he-find__input"
          type="text"
          [placeholder]="'editor.substituirPor' | translate"
          autocomplete="off"
          [id]="ids.replace"
          [value]="replacement()"
          (input)="replacement.set($any($event.target).value)"
        />
        <button type="button" class="bdl-he-find__text-btn" [disabled]="!total()" (click)="replaceOne()">{{ 'editor.substituir' | translate }}</button>
        <button type="button" class="bdl-he-find__text-btn" [disabled]="!total()" (click)="replaceAll()">{{ 'editor.substituirTudo' | translate }}</button>
      </div>
      <div class="bdl-he-find__group">
        <label class="bdl-he-find__check">
          <input type="checkbox" [checked]="matchCase()" (change)="matchCase.set($any($event.target).checked); search()" />
          {{ 'editor.maiusculas' | translate }}
        </label>
        <label class="bdl-he-find__check">
          <input type="checkbox" [checked]="wholeWord()" (change)="wholeWord.set($any($event.target).checked); search()" />
          {{ 'editor.palavraInteira' | translate }}
        </label>
        <button type="button" class="bdl-he-find__btn" [attr.aria-label]="'editor.fecharBusca' | translate" (click)="closed.emit()">
          <span class="material-symbols-rounded" aria-hidden="true">close</span>
        </button>
      </div>
    </div>
  `,
})
export class HtmlEditorFindBar {
  readonly root = input.required<HTMLElement>();
  readonly closed = output<void>();
  /** O texto mudou por aqui (substituir): o editor grava um passo no histórico. */
  readonly changed = output<void>();

  protected readonly ids = { find: nextId('he-find'), replace: nextId('he-replace') };
  protected readonly query = signal('');
  protected readonly replacement = signal('');
  protected readonly matchCase = signal(false);
  protected readonly wholeWord = signal(false);
  private readonly matches = signal<Range[]>([]);
  private readonly index = signal(0);
  protected readonly total = computed(() => this.matches().length);
  protected readonly counter = computed(() => {
    if (!this.query()) return '';
    return this.total() ? tr('editor.findCount', { index: this.index() + 1, total: this.total() }) : tr('editor.noResults');
  });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly api = highlightApi();
  private onRootInput = (): void => this.search(false);

  constructor() {
    afterNextRender(() => {
      this.host.nativeElement.querySelector<HTMLInputElement>('.bdl-he-find__input')?.focus();
      this.root().addEventListener('input', this.onRootInput);
    });
    inject(DestroyRef).onDestroy(() => {
      this.root().removeEventListener('input', this.onRootInput);
      this.api?.registry.delete(ALL);
      this.api?.registry.delete(CURRENT);
    });
  }

  protected onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.search();
  }

  protected onEnter(event: Event): void {
    event.preventDefault();
    this.step((event as KeyboardEvent).shiftKey ? -1 : 1);
  }

  protected onEscape(event: Event): void {
    event.stopPropagation();
    this.closed.emit();
  }

  /** Recalcula as ocorrências. `reveal`: rola até a atual. */
  search(reveal = true): void {
    const query = this.query();
    if (!query) {
      this.matches.set([]);
      this.paint();
      return;
    }
    const root = this.root();
    const doc = root.ownerDocument;
    // Texto corrido por bloco: um "\n" entre blocos impede uma ocorrência de atravessar parágrafos.
    const pieces: { node: Text; start: number }[] = [];
    let full = '';
    let lastBlock: Element | null = null;
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
      const block = node.parentElement?.closest(TEXT_BLOCK_SELECTOR) ?? null;
      if (pieces.length && block !== lastBlock) full += '\n';
      lastBlock = block;
      pieces.push({ node, start: full.length });
      full += node.data;
    }
    const word = this.wholeWord();
    const source = `${word ? '(?<![\\p{L}\\p{N}_])' : ''}${escapeRegExp(query)}${word ? '(?![\\p{L}\\p{N}_])' : ''}`;
    const regex = new RegExp(source, `gu${this.matchCase() ? '' : 'i'}`);
    const locate = (offset: number, end: boolean): { node: Text; offset: number } | null => {
      for (let i = pieces.length - 1; i >= 0; i -= 1) {
        const piece = pieces[i];
        if (offset > piece.start || (!end && offset === piece.start)) {
          return { node: piece.node, offset: Math.min(offset - piece.start, piece.node.data.length) };
        }
      }
      return null;
    };
    const ranges: Range[] = [];
    for (const match of full.matchAll(regex)) {
      if (!match[0]) continue;
      const a = locate(match.index ?? 0, false);
      const b = locate((match.index ?? 0) + match[0].length, true);
      if (!a || !b) continue;
      const range = doc.createRange();
      range.setStart(a.node, a.offset);
      range.setEnd(b.node, b.offset);
      ranges.push(range);
    }
    this.matches.set(ranges);
    this.index.set(Math.min(this.index(), Math.max(0, ranges.length - 1)));
    this.paint();
    if (reveal) this.reveal();
  }

  protected step(delta: number): void {
    const total = this.total();
    if (!total) return;
    this.index.set((this.index() + delta + total) % total);
    this.paint();
    this.reveal();
  }

  protected replaceOne(): void {
    const range = this.matches()[this.index()];
    if (!range) return;
    range.deleteContents();
    if (this.replacement()) range.insertNode(range.startContainer.ownerDocument!.createTextNode(this.replacement()));
    this.root().normalize();
    this.changed.emit();
    this.search();
  }

  protected replaceAll(): void {
    const ranges = this.matches();
    if (!ranges.length) return;
    // Do fim para o começo: substituir antes não desloca as ocorrências que faltam.
    for (let i = ranges.length - 1; i >= 0; i -= 1) {
      ranges[i].deleteContents();
      if (this.replacement()) ranges[i].insertNode(this.root().ownerDocument.createTextNode(this.replacement()));
    }
    this.root().normalize();
    this.changed.emit();
    this.index.set(0);
    this.search(false);
  }

  private paint(): void {
    if (!this.api) return;
    const { registry, Highlight } = this.api;
    const ranges = this.matches();
    const current = ranges[this.index()];
    registry.set(ALL, new Highlight(...ranges));
    if (current) registry.set(CURRENT, new Highlight(current));
    else registry.delete(CURRENT);
  }

  private reveal(): void {
    const range = this.matches()[this.index()];
    const el = range?.startContainer.parentElement;
    el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
}
