import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { CdkConnectedOverlay, ConnectedPosition, Overlay, OverlayModule } from '@angular/cdk/overlay';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BdlTag } from '@epogram/bdl/tag';
import { BdlSearch, BdlDeleteAlt } from '@epogram/bdl/icon';
import { TranslateModule } from '@ngx-translate/core';

/** Opção crua: objeto livre (lido via labelKey/valueKey). */
export interface Option {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [k: string]: any;
  disabled?: boolean;
  href?: string;
}

export type SelectSize = 'mini' | 'compact' | 'default' | 'large';
export type SelectType = 'select' | 'search';
/** Lista plana de opções **ou** grupos (`{ Grupo: Option[] }`). */
export type SelectOptions = Option[] | Record<string, Option[]>;

interface Row {
  kind: 'header' | 'option' | 'create' | 'empty';
  label: string;
  option?: Option;
}

/**
 * Select — clone fiel do `baseui/select` (controle + dropdown estilo Menu). Cobre
 * single/multi, `type=search` (campo de busca filtrável), `creatable`, `isLoading`,
 * `clearable`, grupos, `value` controlado, sizes e states (error/positive/disabled).
 *
 * Mantém o **contrato single-value (CVA string)** e as classes `__control`/`__value`/
 * `__arrow` usadas pela **Pagination** (✅): quando `!searchable && !multi && type=select`
 * o controle continua sendo um `<button>` idêntico ao anterior.
 */
@Component({
  selector: 'bdl-select',
  exportAs: 'bdlSelect',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, BdlTag, BdlSearch, BdlDeleteAlt, OverlayModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Select), multi: true }],
  host: {
    'data-baseweb': 'select',
    class: 'bdl-select-host',
    '[class]': 'hostClasses()',
    '[attr.dir]': 'dir() || null',
  },
})
export class Select implements ControlValueAccessor {
  private static nextId = 0;
  /** Id da lista de opções: o `combobox` aberto aponta para ela em `aria-controls`. */
  protected readonly menuId = `bdl-select-menu-${Select.nextId++}`;

  /**
   * De onde o menu se ancora: o próprio campo. O menu vive num overlay do CDK (no fim do `<body>`),
   * e não dentro do campo — a folha que rola (o modal do currículo) o cortava, e a lista ficava
   * pela metade, sem espaço para ver as opções.
   */
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Abre para baixo e, sem espaço, para cima; a altura é a que couber (`flexibleDimensions`). */
  protected readonly positions: ConnectedPosition[] = [
    { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
    { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
  ];
  /** Rolar a página reposiciona o menu; o campo sair da tela o fecha. */
  protected readonly scrollStrategy = inject(Overlay).scrollStrategies.reposition({ autoClose: true });
  /** A largura do campo no momento em que o menu abre: o overlay não herda a do pai. */
  protected readonly menuWidth = signal<number | string>('');

  readonly options = input<SelectOptions>([]);
  readonly labelKey = input<string>('label');
  readonly valueKey = input<string>('id');
  readonly placeholder = input<string>('Select…');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly size = input<SelectSize>('default');
  readonly type = input<SelectType>('select');
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly multi = input(false, { transform: booleanAttribute });
  readonly creatable = input(false, { transform: booleanAttribute });
  readonly isLoading = input(false, { transform: booleanAttribute });
  readonly clearable = input(true, { transform: booleanAttribute });
  readonly startOpen = input(false, { transform: booleanAttribute });
  readonly closeOnSelect = input(true, { transform: booleanAttribute });
  readonly autoFocus = input(false, { transform: booleanAttribute });
  /**
   * Filtro LOCAL das opções pelo texto digitado (padrão). Desligue na busca remota, quando
   * `options` já vem filtrado de um servidor: o servidor ignora acento e caixa, e o filtro
   * local derrubaria "Medellín" ao digitar "medellin". Escute `inputChange` para buscar.
   */
  readonly filterOptions = input(true, { transform: booleanAttribute });
  /** Texto da linha sem opções. */
  readonly noResultsText = input<string>('No results found');
  /** Texto da linha sem opções enquanto `isLoading` (a busca ainda não respondeu). */
  readonly loadingText = input<string>('Loading…');
  readonly ariaLabel = input<string>('');
  readonly dir = input<string>('');
  /** `searchable` default = `type===search` (campo digitável). */
  readonly searchable = input<boolean | undefined>(undefined);
  /** Valor controlado inicial — array de opções (casadas por valueKey). */
  readonly value = input<Option[] | undefined>(undefined);

  readonly changed = output<Option[]>();
  readonly inputChange = output<string>();
  readonly blurred = output<void>();

  private readonly _nativeInput = viewChild<ElementRef<HTMLInputElement>>('nativeInput');
  private readonly _controlBtn = viewChild<ElementRef<HTMLButtonElement>>('controlBtn');
  private readonly overlayDir = viewChild(CdkConnectedOverlay);

  // ── estado interno ──
  protected readonly open = signal(false);
  protected readonly focused = signal(false);
  protected readonly inputValue = signal('');
  protected readonly selectedOptions = signal<Option[]>([]);
  protected readonly highlighted = signal(0);
  /**
   * O texto do campo nasceu do rótulo escolhido (o Backspace o transformou em texto editável): se ele
   * for apagado até o fim, o valor sai junto. Texto digitado POR CIMA do valor não conta — apagá-lo
   * devolve o rótulo.
   */
  private readonly editingValue = signal(false);
  /**
   * O valor que o formulário escreveu (`writeValue`) antes de a opção dele existir.
   *
   * Lista que chega DEPOIS do valor — a do servidor, carregada quando a tela abre — deixava o
   * controle vazio para sempre: o formulário tinha "201to1000" e a tela mostrava o placeholder,
   * e salvar sem mexer gravava o que a pessoa não via. O valor espera aqui e entra quando a opção
   * aparecer; uma escolha da pessoa no meio do caminho o descarta.
   */
  private readonly pendingValue = signal<string | null>(null);

  constructor() {
    // inputs só estão resolvidos dentro de effect() — semeia valor/startOpen/autoFocus reativo.
    effect(() => {
      const v = this.value();
      if (v !== undefined) this.selectedOptions.set(this.resolve(v));
    });
    effect(() => {
      const pending = this.pendingValue();
      if (pending === null) return;
      const vk = this.valueKey();
      const match = this.flat().find((o) => String(o[vk]) === pending);
      if (!match) return;
      untracked(() => {
        this.selectedOptions.set([match]);
        this.pendingValue.set(null);
      });
    });
    effect(() => {
      if (this.startOpen()) this.show();
    });
    effect(() => {
      if (this.autoFocus()) this.focused.set(true);
    });
    // O tamanho do menu muda com as opções (a busca remota as traz DEPOIS de abrir), e o overlay só
    // reavalia a posição quando mandam: um menu que coube embaixo com uma linha precisa subir, ou
    // encolher, quando ganha vinte.
    afterRenderEffect(() => {
      this.rows();
      if (this.open()) this.overlayDir()?.overlayRef?.updatePosition();
    });
  }

  // ── derivados ──
  protected readonly isSearch = computed(() => this.type() === 'search');
  protected readonly isSearchable = computed(() => this.searchable() ?? this.isSearch());
  /** Controle vira `<div>` (input/tags) quando busca/multi; senão `<button>` (Pagination). */
  protected readonly rich = computed(() => this.isSearchable() || this.multi() || this.isSearch());

  protected readonly isEmpty = computed(() => this.selectedOptions().length === 0);
  /**
   * O nome acessível do controle: o que ele é E o valor que está nele.
   *
   * Era só `ariaLabel` (ou o placeholder), e o `aria-label` substitui o conteúdo do botão:
   * o leitor de tela anunciava "Ordenar os vídeos" sem nunca dizer QUAL ordem estava
   * escolhida, e o nome não continha o texto que aparece no botão — quem comanda por voz
   * dizendo o que lê na tela não acionava o controle (WCAG 2.5.3, AXE
   * `label-content-name-mismatch`).
   */
  protected readonly controlLabel = computed(() => {
    const name = this.ariaLabel() || this.placeholder();
    const shown = this.isEmpty() ? this.placeholder() : this.singleLabel();
    return !shown || shown === name ? name : `${name}: ${shown}`;
  });
  protected readonly singleLabel = computed(() => {
    const o = this.selectedOptions()[0];
    return o ? String(o[this.labelKey()]) : '';
  });
  protected readonly showClear = computed(
    () => this.clearable() && !this.isEmpty() && !this.disabled(),
  );

  protected readonly hostClasses = computed(() =>
    [
      'bdl-select-host',
      `bdl-select--${this.size()}`,
      this.error() ? 'bdl-select--error' : '',
      this.positive() ? 'bdl-select--positive' : '',
      this.disabled() ? 'bdl-select--disabled' : '',
      this.focused() || this.open() ? 'bdl-select--focused' : '',
      this.isSearch() ? 'bdl-select--search' : '',
      this.multi() ? 'bdl-select--multi' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  protected readonly tagSize = computed<'small' | 'medium' | 'large'>(() => {
    const s = this.size();
    return s === 'large' ? 'medium' : s === 'mini' ? 'small' : 'small';
  });

  /** Linhas do dropdown: grupos + filtro de busca + "Create …". */
  protected readonly rows = computed<Row[]>(() => {
    const lk = this.labelKey();
    const typed = this.inputValue().toLowerCase();
    const q = this.filterOptions() ? typed : '';
    const groups = this.normalize();
    const taken = new Set(this.selectedOptions().map((o) => o[this.valueKey()]));
    const out: Row[] = [];
    for (const [name, opts] of groups) {
      const visible = opts.filter((o) => {
        if (this.multi() && taken.has(o[this.valueKey()])) return false;
        return !q || String(o[lk]).toLowerCase().includes(q);
      });
      if (!visible.length) continue;
      if (name) out.push({ kind: 'header', label: name });
      for (const o of visible) out.push({ kind: 'option', label: String(o[lk]), option: o });
    }
    if (this.creatable() && typed) {
      const exists = out.some((r) => r.option && String(r.option[lk]).toLowerCase() === typed);
      if (!exists) out.push({ kind: 'create', label: this.inputValue() });
    }
    if (!out.length) out.push({ kind: 'empty', label: this.isLoading() ? this.loadingText() : this.noResultsText() });
    return out;
  });

  // ── ações ──
  /** Abre o menu com a largura do campo: o overlay não herda a do pai. */
  private show(): void {
    this.menuWidth.set(this.host.nativeElement.getBoundingClientRect().width);
    this.open.set(true);
  }

  protected toggle(): void {
    if (this.disabled()) return;
    if (this.open()) {
      this.open.set(false);
      return;
    }
    this.show();
    this.highlighted.set(this.firstHighlightIndex());
  }

  protected openMenu(): void {
    if (this.disabled() || this.open()) return;
    this.show();
    this.highlighted.set(this.firstHighlightIndex());
  }

  /**
   * Clicar em qualquer ponto do campo (o texto do valor escolhido, o ícone de busca, a seta) leva o foco
   * ao `<input>`. Antes só o miolo vazio ao lado do texto o recebia: clicar em "Brasil" abria a lista e
   * deixava o foco no `<body>`, e o Backspace e a digitação não chegavam ao campo.
   */
  protected onControlClick(): void {
    this._nativeInput()?.nativeElement.focus();
    this.openMenu();
  }

  protected onInput(ev: Event): void {
    const v = (ev.target as HTMLInputElement).value;
    this.inputValue.set(v);
    this.show();
    this.highlighted.set(0);
    this.inputChange.emit(v);
    // O texto veio do rótulo escolhido e foi apagado até o fim: o valor sai junto.
    if (!v && this.editingValue()) this.dropSelection();
  }

  /**
   * Backspace num campo de busca que já tem um valor escolhido. O rótulo não é texto do `<input>` (é um
   * `<span>` ao lado dele), então não havia o que apagar, e só o ícone de limpar tirava o valor. Aqui o
   * rótulo vira texto editável, menos o último caractere (com Ctrl/Alt/⌘, menos a última palavra): dali
   * em diante o Backspace é o do próprio campo, e a busca acompanha o que sobra.
   *
   * O valor escolhido continua valendo enquanto sobrar texto; se a pessoa sair sem escolher, o rótulo
   * volta (`closeMenu`). Só em seleção única: nas tags de `multi` o Backspace não é desta regra.
   */
  protected onKeydown(ev: KeyboardEvent): void {
    if (ev.key !== 'Backspace' || this.multi() || this.isEmpty() || this.inputValue()) return;
    ev.preventDefault();
    const label = this.singleLabel();
    const byWord = ev.ctrlKey || ev.altKey || ev.metaKey;
    const rest = byWord ? label.replace(/\s*\S+\s*$/, '') : label.slice(0, -1);
    if (!rest.trim()) {
      this.dropSelection();
      this.show();
      return;
    }
    // Grava no próprio `<input>` já: o `[value]` só é regravado na próxima renderização, e o Backspace
    // seguinte (a tecla segurada repete a cada ~30 ms) agiria sobre um campo ainda vazio.
    (ev.target as HTMLInputElement).value = rest;
    this.editingValue.set(true);
    this.inputValue.set(rest);
    this.show();
    this.highlighted.set(0);
    this.inputChange.emit(rest);
  }

  protected pickRow(row: Row): void {
    if (row.kind === 'header' || row.kind === 'empty') return;
    const opt: Option =
      row.kind === 'create'
        ? { [this.valueKey()]: row.label, [this.labelKey()]: row.label }
        : (row.option as Option);
    if (opt.disabled) return;
    this.select(opt);
  }

  private select(opt: Option): void {
    this.pendingValue.set(null);
    if (this.multi()) {
      this.selectedOptions.update((cur) => [...cur, opt]);
    } else {
      this.selectedOptions.set([opt]);
    }
    this.resetInput();
    this.onChange(String(opt[this.valueKey()]));
    this.onTouched();
    this.changed.emit(this.selectedOptions());
    if (this.closeOnSelect() && !this.multi()) this.open.set(false);
  }

  protected removeTag(opt: Option, ev?: Event): void {
    ev?.stopPropagation();
    const vk = this.valueKey();
    this.selectedOptions.update((cur) => cur.filter((o) => o[vk] !== opt[vk]));
    this.changed.emit(this.selectedOptions());
  }

  protected clearAll(ev: Event): void {
    ev.stopPropagation();
    this.resetInput();
    this.dropSelection();
  }

  /** Tira o valor escolhido e avisa quem escuta. */
  private dropSelection(): void {
    this.pendingValue.set(null);
    this.editingValue.set(false);
    this.selectedOptions.set([]);
    this.onChange('');
    this.changed.emit([]);
  }

  protected closeMenu(): void {
    this.open.set(false);
    this.resetInput();
  }

  /** O CDK fechou o menu por conta própria (Esc, o campo saiu da tela): o estado acompanha. */
  protected onMenuDetach(): void {
    if (this.open()) this.closeMenu();
  }

  /**
   * Apaga o texto digitado. Avisa `inputChange('')` quando havia texto: quem espelha a digitação
   * (a busca remota) precisa saber que o campo voltou a ficar vazio, senão filtra para sempre
   * pelo texto antigo.
   */
  private resetInput(): void {
    this.editingValue.set(false);
    if (!this.inputValue()) return;
    this.inputValue.set('');
    this.inputChange.emit('');
  }

  protected isHighlighted(i: number, row: Row): boolean {
    return row.kind === 'option' && this.highlighted() === i;
  }

  protected isSelected(row: Row): boolean {
    if (!row.option) return false;
    const vk = this.valueKey();
    return this.selectedOptions().some((o) => o[vk] === row.option![vk]);
  }

  /** Índice (em `rows`) onde o highlight deve iniciar ao abrir: a opção selecionada,
   *  ou a primeira opção navegável. Evita destacar o primeiro item quando há seleção. */
  private firstHighlightIndex(): number {
    const rows = this.rows();
    const vk = this.valueKey();
    const sel = this.selectedOptions();
    if (sel.length) {
      const i = rows.findIndex(
        (r) => r.kind === 'option' && !!r.option && sel.some((s) => s[vk] === r.option![vk]),
      );
      if (i >= 0) return i;
    }
    const first = rows.findIndex((r) => r.kind === 'option');
    return first >= 0 ? first : 0;
  }

  // ── helpers ──
  private normalize(): Array<[string, Option[]]> {
    const opts = this.options();
    if (Array.isArray(opts)) return [['', opts]];
    return Object.entries(opts).map(([k, v]) => [k === '__ungrouped' ? '' : k, v]);
  }

  private flat(): Option[] {
    return this.normalize().flatMap(([, v]) => v);
  }

  /** Casa valores parciais (ex.: `[{color:'#00FFFF'}]`) com as opções reais. */
  private resolve(partials: Option[]): Option[] {
    const vk = this.valueKey();
    const all = this.flat();
    return partials.map((p) => all.find((o) => o[vk] === p[vk]) ?? p);
  }

  // ── CVA (single-value string — Pagination/ngModel) ──
  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};
  writeValue(v: string | null): void {
    if (v == null || v === '') {
      this.pendingValue.set(null);
      this.selectedOptions.set([]);
      return;
    }
    const vk = this.valueKey();
    const match = this.flat().find((o) => String(o[vk]) === String(v));
    this.selectedOptions.set(match ? [match] : []);
    // Sem a opção ainda (lista que chega depois): o valor espera por ela — ver `pendingValue`.
    this.pendingValue.set(match ? null : String(v));
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(): void {
    /* via input */
  }

  // ── public API (control-ref / input-ref equivalents) ──
  setDropdownOpen(open: boolean): void {
    if (open) {
      this.show();
      this.highlighted.set(this.firstHighlightIndex());
    } else {
      this.open.set(false);
    }
  }

  setInputValue(value: string): void {
    this.inputValue.set(value);
    if (value) this.show();
  }

  focus(): void {
    this._nativeInput()?.nativeElement.focus();
    this._controlBtn()?.nativeElement.focus();
  }

  protected onBlur(): void {
    this.focused.set(false);
    this.blurred.emit();
  }
}
