import {
  ChangeDetectionStrategy,
  Component,
  afterRenderEffect,
  ElementRef,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  input,
  linkedSignal,
  numberAttribute,
  output,
  signal,
  viewChild,
  inject,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CdkConnectedOverlay, ConnectedPosition, Overlay, OverlayModule } from '@angular/cdk/overlay';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounce, distinctUntilChanged, filter, map, timer } from 'rxjs';
import { Spinner } from '@epogram/bdl/spinner';
import { countText } from '@epogram/bdl';
import { TranslateService } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

export type AutocompleteSize = 'mini' | 'compact' | 'default' | 'large';

let sequence = 0;
/** Ids únicos e estáveis — `aria-controls` e `aria-activedescendant` exigem. */
function uid(): string {
  sequence += 1;
  return String(sequence);
}

/**
 * Autocomplete — campo de texto com sugestões buscadas **sob demanda**.
 *
 * Componente BURRO: não sabe de onde vêm as opções nem como buscá-las. Ele
 * apenas emite `(search)` — já com debounce — e renderiza o que recebe em
 * `[options]`. Quem chama decide a fonte, e por isso o mesmo campo serve para
 * pessoas, produtos, cidades ou o que vier depois.
 *
 * ```html
 * <bdl-autocomplete
 *   formControlName="email"
 *   [options]="candidates()"
 *   [isLoading]="isSearchingCandidates()"
 *   [optionLabel]="candidateName"
 *   [optionDescription]="candidateEmail"
 *   [optionValue]="candidateEmail"
 *   [optionKey]="candidateId"
 *   (search)="onCandidateSearch($event)"
 *   (optionSelect)="onCandidateSelect($event)" />
 * ```
 *
 * O que ELE resolve, para não ser refeito pela metade em cada tela:
 *
 * - **Debounce.** Sem ele cada tecla vira requisição, e a última resposta a
 *   chegar vence — não a última pedida.
 * - **Estados distintos.** Buscando, "nada encontrado" e "digite para buscar"
 *   são três coisas; uma lista vazia não diz qual delas é.
 * - **Teclado e ARIA.** Combobox acessível tem contrato próprio
 *   (`aria-activedescendant`, roles de listbox, contagem anunciada) que é fácil
 *   de implementar pela metade.
 *
 * O texto continua LIVRE: escolher da lista é atalho, não obrigação — é o que
 * preserva convidar quem ainda não tem conta.
 *
 * Complementa o `bdl-combobox`, que é a versão de lista já carregada.
 */
@Component({
  selector: 'bdl-autocomplete',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NgTemplateOutlet, Spinner, OverlayModule],
  styleUrl: './autocomplete.component.scss',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BdlAutocomplete), multi: true },
  ],
  template: `
    <div class="bdl-autocomplete" [class]="'bdl-autocomplete--' + size()">
      <div
        #fieldEl
        class="bdl-autocomplete__field"
        [class.bdl-autocomplete__field--disabled]="isDisabled()"
        [class.bdl-autocomplete__field--error]="error()"
        [class.bdl-autocomplete__field--positive]="positive()">
        <input
          #inputEl
          class="bdl-autocomplete__input"
          [type]="type()"
          [id]="id() || inputId"
          [value]="query()"
          [disabled]="isDisabled()"
          [attr.placeholder]="placeholder()"
          autocomplete="off"
          role="combobox"
          aria-haspopup="listbox"
          aria-autocomplete="list"
          [attr.aria-label]="ariaLabel() || null"
          [attr.aria-expanded]="isOpen()"
          [attr.aria-controls]="listboxId"
          [attr.aria-activedescendant]="activeOptionId()"
          (input)="onInput($event)"
          (focus)="onFocus()"
          (blur)="onBlur($event)"
          (keydown)="onKeydown($event)" />

        @if (isBusy()) {
          <bdl-spinner class="bdl-autocomplete__spinner" size="small" />
        } @else if (clearable() && query() && !isDisabled()) {
          <button
            type="button"
            class="bdl-autocomplete__clear"
            [attr.aria-label]="clearLabel()"
            (mousedown)="onClear($event)">
            <span class="material-symbols-rounded" aria-hidden="true">close</span>
          </button>
        }
      </div>

      <!--
        A lista mora num overlay (CDK) ancorado no campo, e não dentro dele — como no bdl-select.
        Dentro, quem rola (a gaveta do currículo) a cortava, e com o campo perto do fim da gaveta
        sobravam duas opções à vista. Abre para baixo e, sem espaço, para cima, com a altura que
        couber. Sem fundo: quem fecha é o blur do campo, como antes.
      -->
      <ng-template
        cdkConnectedOverlay
        [cdkConnectedOverlayOrigin]="fieldEl"
        [cdkConnectedOverlayOpen]="isOpen()"
        [cdkConnectedOverlayPositions]="positions"
        [cdkConnectedOverlayWidth]="popoverWidth()"
        [cdkConnectedOverlayFlexibleDimensions]="true"
        [cdkConnectedOverlayGrowAfterOpen]="true"
        [cdkConnectedOverlayMinHeight]="48"
        [cdkConnectedOverlayViewportMargin]="4"
        [cdkConnectedOverlayScrollStrategy]="scrollStrategy"
        cdkConnectedOverlayPanelClass="bdl-root"
        (detach)="close()"
      >
        <!-- A classe de tamanho vai junto: as regras de altura da opção são "--mini __option". -->
        <div class="bdl-autocomplete__popover" [class]="'bdl-autocomplete--' + size()">
          @if (options().length) {
            <ul
              #listboxEl
              class="bdl-autocomplete__listbox"
              role="listbox"
              [id]="listboxId"
              [attr.aria-label]="listboxLabel()"
              [attr.aria-busy]="isBusy()"
              (mousedown)="$event.preventDefault()">
              @for (option of options(); track optionKey()(option); let i = $index) {
                <li
                  role="option"
                  class="bdl-autocomplete__option"
                  [id]="optionElementId(i)"
                  [class.bdl-autocomplete__option--active]="i === activeIndex()"
                  [attr.aria-selected]="i === activeIndex()"
                  (mousedown)="onOptionMousedown($event, option)"
                  (mouseenter)="activeIndex.set(i)">
                  @if (optionTemplate(); as tpl) {
                    <ng-container
                      [ngTemplateOutlet]="tpl"
                      [ngTemplateOutletContext]="{ $implicit: option, index: i }" />
                  } @else {
                    <span class="bdl-autocomplete__option-label">{{ optionLabel()(option) }}</span>
                    @if (optionDescription()(option); as description) {
                      <span class="bdl-autocomplete__option-description">{{ description }}</span>
                    }
                  }
                </li>
              }
            </ul>
          } @else {
            <!-- Lista vazia não é um estado só: quem está buscando, quem não
                 achou nada e quem ainda não digitou o bastante precisam de
                 respostas diferentes. -->
            <p class="bdl-autocomplete__status">
              @if (isBusy()) {
                {{ loadingText() }}
              } @else if (needsMoreChars()) {
                {{ hintText() }}
              } @else {
                {{ emptyText() }}
              }
            </p>
          }
        </div>
      </ng-template>

      <!-- Resultado anunciado a quem não vê a lista abrir. -->
      <span class="bdl-autocomplete__sr-only" role="status" aria-live="polite">
        {{ announcement() }}
      </span>
    </div>
  `,
})
export class BdlAutocomplete<T> implements ControlValueAccessor {
  private readonly translate = inject(TranslateService);

  /** Opções a exibir. Quem chama busca e entrega — o componente não conhece a fonte. */
  readonly options = input<readonly T[]>([]);
  /** Busca em andamento no consumidor: mostra o giro e ocupa a lista. */
  readonly isLoading = input(false, { transform: booleanAttribute });

  readonly valueIn = input('', { alias: 'value' });
  readonly placeholder = input<string>('');
  readonly id = input<string>('');
  readonly ariaLabel = input<string>('');
  readonly type = input<string>('text');
  readonly size = input<AutocompleteSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly clearable = input(true, { transform: booleanAttribute });

  /** Rótulo principal da linha. */
  readonly optionLabel = input<(option: T) => string>((option) => String(option));
  /** Linha secundária (e-mail, cidade, código). Vazia = não renderiza. */
  readonly optionDescription = input<(option: T) => string>(() => '');
  /** O que vai para o campo ao escolher. Padrão: o próprio rótulo. */
  readonly optionValue = input<((option: T) => string) | null>(null);
  /** Identidade estável da opção, para o `track` do `@for`. */
  readonly optionKey = input<(option: T) => unknown>((option) => option);
  /**
   * Renderização própria da linha (`$implicit` = opção, `index` = posição).
   * Existe para os casos com avatar/tags; sem ela vale rótulo + descrição.
   */
  readonly optionTemplate = input<TemplateRef<{ $implicit: T; index: number }> | null>(null);

  /**
   * Mínimo de caracteres para buscar. `0` (padrão) busca ao receber foco — é o
   * que faz o campo listar as primeiras opções sem o usuário digitar nada.
   */
  readonly minChars = input(0, { transform: numberAttribute });
  /** Espera entre a última tecla e a busca. */
  readonly debounceMs = input(300, { transform: numberAttribute });

  readonly loadingText = input<string>(tr('bdl.searching'));
  readonly emptyText = input<string>(this.translate.instant('bdl.autocomplete.empty'));
  readonly hintText = input<string>(this.translate.instant('bdl.autocomplete.hint'));
  readonly listboxLabel = input<string>(this.translate.instant('bdl.autocomplete.listbox'));
  readonly clearLabel = input<string>(tr('bdl.clear'));

  /** Termo a buscar — já com debounce e respeitando `minChars`. */
  readonly search = output<string>();
  readonly optionSelect = output<T>();
  readonly valueChange = output<string>();

  protected readonly inputId = `bdl-autocomplete-${uid()}`;
  protected readonly listboxId = `bdl-autocomplete-listbox-${uid()}`;

  /** Texto do campo: segue `[value]` e o que o usuário digita. */
  protected readonly query = linkedSignal(() => this.valueIn());
  protected readonly isOpen = signal(false);
  protected readonly activeIndex = signal(-1);

  /** Termo aguardando debounce. `null` = nada pendente. */
  private readonly pendingTerm = signal<string | null>(null);
  /** Entre a tecla e a emissão — para a UI não dizer "nada encontrado" cedo demais. */
  private readonly isDebouncing = signal(false);
  /** Último termo pedido ao consumidor; `null` = nada pedido ainda. */
  private readonly requested = signal<string | null>(null);

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');
  private readonly listboxEl = viewChild<ElementRef<HTMLUListElement>>('listboxEl');
  private readonly fieldEl = viewChild<ElementRef<HTMLDivElement>>('fieldEl');
  private readonly overlayDir = viewChild(CdkConnectedOverlay);

  /** Abre para baixo e, sem espaço, para cima; a altura é a que couber (`flexibleDimensions`). */
  protected readonly positions: ConnectedPosition[] = [
    { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
    { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
  ];
  /** Rolar a página reposiciona a lista; o campo sair da tela a fecha. */
  protected readonly scrollStrategy = inject(Overlay).scrollStrategies.reposition({ autoClose: true });
  /** A largura do campo quando a lista abre: o overlay não herda a do pai. */
  protected readonly popoverWidth = signal<number | string>('');

  /** Ocupado = esperando o debounce OU esperando o consumidor responder. */
  protected readonly isBusy = computed(() => this.isLoading() || this.isDebouncing());

  protected readonly needsMoreChars = computed(() => this.query().trim().length < this.minChars());

  protected readonly activeOptionId = computed(() =>
    this.activeIndex() >= 0 ? this.optionElementId(this.activeIndex()) : null,
  );

  /**
   * Anúncio para quem não vê a lista abrir. Em branco com a lista fechada ou
   * ocupada, para não tagarelar a cada tecla.
   */
  protected readonly announcement = computed(() => {
    if (!this.isOpen() || this.isBusy() || this.needsMoreChars()) return '';
    const total = this.options().length;
    if (!total) return this.emptyText();
    return countText(this.translate, total, 'bdl.autocomplete.available');
  });

  constructor() {
    // Uma emissão por pausa na digitação, nunca duas para o mesmo termo.
    // `debounce` com fábrica (e não `debounceTime`) porque `debounceMs` é input:
    // mudá-lo passa a valer na próxima tecla, sem reassinar nada.
    toObservable(this.pendingTerm)
      .pipe(
        filter((term): term is string => term !== null),
        debounce(() => timer(this.debounceMs())),
        map((term) => term.trim()),
        filter((term) => term.length >= this.minChars()),
        distinctUntilChanged(),
      )
      .subscribe((term) => {
        this.isDebouncing.set(false);
        this.requested.set(term);
        this.search.emit(term);
      });

    // A lista muda de tamanho com as opções (a busca as traz DEPOIS de abrir), e o overlay só
    // reavalia a posição quando mandam: uma lista que coube embaixo com a dica de uma linha
    // precisa subir, ou encolher, quando chegam quarenta idiomas. A largura é a do campo agora.
    afterRenderEffect(() => {
      this.options();
      this.isBusy();
      if (!this.isOpen()) return;
      const width = this.fieldEl()?.nativeElement.getBoundingClientRect().width;
      if (width && width !== this.popoverWidth()) this.popoverWidth.set(width);
      this.overlayDir()?.overlayRef?.updatePosition();
    });

    // Mantém a opção ativa visível durante a navegação por teclado.
    effect(() => {
      const index = this.activeIndex();
      const listbox = this.listboxEl()?.nativeElement;
      if (index < 0 || !listbox) return;
      listbox.children[index]?.scrollIntoView({ block: 'nearest' });
    });
  }

  protected onInput(event: Event): void {
    const text = (event.target as HTMLInputElement).value;
    this.query.set(text);
    this.activeIndex.set(-1);
    this.isOpen.set(true);
    this.requestSearch(text);
    this.emitValue(text);
  }

  protected onFocus(): void {
    this.isOpen.set(true);
    // Reabrir com o mesmo texto não gera requisição nova — o consumidor ainda
    // tem as opções daquele termo.
    if (this.requested() !== this.query().trim()) this.requestSearch(this.query());
  }

  protected onBlur(event: FocusEvent): void {
    // Clique DENTRO da lista não fecha aqui: o mousedown do item ainda vai rodar.
    const listbox = this.listboxEl()?.nativeElement;
    const next = event.relatedTarget as Node | null;
    if (listbox && next && listbox.contains(next)) return;
    this.close();
    this.onTouched();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const total = this.options().length;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.isOpen.set(true);
        if (total) this.activeIndex.update((i) => (i + 1) % total);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.isOpen.set(true);
        if (total) this.activeIndex.update((i) => (i <= 0 ? total - 1 : i - 1));
        break;
      case 'Home':
        if (!this.isOpen() || !total) return;
        event.preventDefault();
        this.activeIndex.set(0);
        break;
      case 'End':
        if (!this.isOpen() || !total) return;
        event.preventDefault();
        this.activeIndex.set(total - 1);
        break;
      case 'Enter': {
        const option = this.options()[this.activeIndex()];
        if (!this.isOpen() || !option) return;
        // Só intercepta quando há escolha a fazer — sem opção ativa, o Enter
        // segue para o formulário e continua submetendo.
        event.preventDefault();
        this.choose(option);
        break;
      }
      case 'Escape':
        if (!this.isOpen()) return;
        event.preventDefault();
        this.close();
        break;
      case 'Tab':
        this.close();
        break;
    }
  }

  protected onOptionMousedown(event: MouseEvent, option: T): void {
    // `mousedown` + preventDefault: no `click` o campo já teria perdido o foco
    // e a lista teria fechado antes de a escolha acontecer.
    event.preventDefault();
    this.choose(option);
  }

  protected onClear(event: MouseEvent): void {
    event.preventDefault();
    this.query.set('');
    this.activeIndex.set(-1);
    this.requestSearch('');
    this.emitValue('');
    this.inputEl()?.nativeElement.focus();
  }

  protected optionElementId(index: number): string {
    return `${this.listboxId}-option-${index}`;
  }

  private requestSearch(term: string): void {
    this.isDebouncing.set(term.trim().length >= this.minChars());
    this.pendingTerm.set(term);
  }

  private choose(option: T): void {
    const text = (this.optionValue() ?? this.optionLabel())(option);
    this.query.set(text);
    // Escolher encerra a busca: sem isto o texto preenchido dispararia mais uma
    // requisição e reabriria a lista por cima do que o usuário acabou de pegar.
    this.pendingTerm.set(null);
    this.isDebouncing.set(false);
    this.requested.set(text.trim());
    this.close();
    this.emitValue(text);
    this.optionSelect.emit(option);
    this.inputEl()?.nativeElement.focus();
  }

  protected close(): void {
    this.isOpen.set(false);
    this.activeIndex.set(-1);
  }

  private emitValue(text: string): void {
    this.valueChange.emit(text);
    this.onChange(text);
  }

  // ── ControlValueAccessor (formControlName / ngModel) ──
  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this.query.set(value ?? '');
    // O formulário reescrever o campo (reset, edição carregada) invalida o que
    // já foi pedido: o próximo foco busca de novo.
    this.requested.set(null);
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
    if (isDisabled) this.close();
  }
}
