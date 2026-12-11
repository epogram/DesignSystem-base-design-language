import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  contentChild,
  forwardRef,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MaskitoDirective } from '@maskito/angular';
import { maskitoTransform } from '@maskito/core';
import { BdlDeleteAlt, BdlHide, BdlShow } from '@epogram/bdl/icon';
import { BdlMask, patternMask } from './mask-models';
import { TranslateModule } from '@ngx-translate/core';

export type InputSize = 'mini' | 'compact' | 'default' | 'large';

/** Marcadores dos slots de enhancer/adornos. */
@Directive({ selector: '[bdlInputStart]' })
export class BdlInputStart {}
@Directive({ selector: '[bdlInputEnd]' })
export class BdlInputEnd {}
@Directive({ selector: '[bdlInputBefore]' })
export class BdlInputBefore {}
@Directive({ selector: '[bdlInputAfter]' })
export class BdlInputAfter {}

/**
 * Input — clone fiel do `baseui/input`. Root com borda 2px (cor por estado:
 * default/focus/error/positive/disabled), `InputContainer` + `<input>` transparente, e
 * enhancers `[bdlInputStart]`/`[bdlInputEnd]` + adornos `[bdlInputBefore]`/`[bdlInputAfter]`.
 * `clearable` mostra o ✕ (DeleteAlt) quando há valor; `type=password` adiciona o toggle Hide/Show.
 * Foco via `:focus-within`.
 */
@Component({
  selector: 'bdl-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, BdlDeleteAlt, BdlHide, BdlShow, MaskitoDirective],
  styleUrl: './input.component.scss',
  template: `
    <div class="bdl-input__root">
      <ng-content select="[bdlInputBefore]" />
      @if (start()) {
        <div class="bdl-input__enhancer"><ng-content select="[bdlInputStart]" /></div>
      }
      <div class="bdl-input__container">
        <input
          #field
          class="bdl-input__field"
          [type]="effectiveType()"
          [attr.id]="inputId()"
          [attr.autocomplete]="autocomplete()"
          [attr.inputmode]="inputMode()"
          [attr.aria-describedby]="ariaDescribedby()"
          [attr.aria-invalid]="error() ? 'true' : null"
          [maskito]="maskOptions()"
          [value]="displayValue()"
          [attr.placeholder]="placeholder()"
          [attr.min]="min()"
          [attr.max]="max()"
          [disabled]="isDisabled()"
          [readOnly]="readOnly()"
          [attr.aria-label]="ariaLabel()"
          (input)="onInput($event)"
          (keydown)="onKeydown($event)"
          (blur)="onTouched()"
        />
      </div>
      @if (clearable() && value() && !isDisabled()) {
        <button type="button" class="bdl-input__icon-btn" [attr.aria-label]="'bdl.clearValue' | translate" (click)="clear()">
          <bdl-delete-alt />
        </button>
      }
      @if (type() === 'password') {
        <button type="button" class="bdl-input__icon-btn" [attr.aria-label]="(reveal() ? 'bdl.input.hide' : 'bdl.input.show') | translate" (click)="toggleReveal()">
          @if (reveal()) {
            <bdl-hide />
          } @else {
            <bdl-show />
          }
        </button>
      }
      @if (end()) {
        <div class="bdl-input__enhancer"><ng-content select="[bdlInputEnd]" /></div>
      }
      <ng-content select="[bdlInputAfter]" />
    </div>
  `,
  host: {
    'data-baseweb': 'input',
    '[class]': 'classes()',
  },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BdlInput), multi: true }],
})
export class BdlInput implements ControlValueAccessor {
  readonly size = input<InputSize>('default');
  readonly value = linkedSignal(() => this.valueIn());
  readonly valueIn = input('', { alias: 'value' });
  readonly placeholder = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly clearable = input(false, { transform: booleanAttribute });
  readonly clearOnEscape = input(true, { transform: booleanAttribute });
  readonly readOnly = input(false, { transform: booleanAttribute });
  readonly autoFocus = input(false, { transform: booleanAttribute });
  readonly type = input<string>('text');
  readonly ariaLabel = input<string>();
  /**
   * O `id` do `<input>` de verdade: é para ele que o `<label for>` aponta. Um `id` posto no
   * `<bdl-input>` fica no elemento de fora, que não é um campo, e o rótulo não o alcança.
   */
  readonly inputId = input<string>();
  /** O `autocomplete` do campo (`cc-number`, `email`…): o navegador só o lê no `<input>` de verdade. */
  readonly autocomplete = input<string>();
  /** O `inputmode` do campo (`numeric`, `decimal`…): escolhe o teclado no celular. */
  readonly inputMode = input<string>();
  /** Os ids dos textos que descrevem o campo (a dica, o erro): o leitor de tela os lê junto dele. */
  readonly ariaDescribedby = input<string>();
  /**
   * Modelo de máscara (motor Maskito). Aceita um `BdlMask` das fábricas de
   * `./mask-models` (`cpfMask()`, `priceMask()`, `phoneMask()`) ou, como atalho,
   * um pattern em string (ex.: `'00/00/0000'`) que vira `patternMask`.
   * `null`/`undefined`/`''` = sem máscara. Toda a lógica vive no modelo, não aqui.
   */
  readonly mask = input<BdlMask | string | null>();
  readonly min = input<number | undefined>(undefined);
  readonly max = input<number | undefined>(undefined);
  /** Valor exibido (com máscara). Mantido por compatibilidade. */
  readonly valueChange = output<string>();
  /** Valor limpo (sem máscara), conforme o `unmask` do modelo. */
  readonly rawValueChange = output<string>();

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  protected readonly start = contentChild(BdlInputStart);
  protected readonly end = contentChild(BdlInputEnd);

  constructor() {
    afterNextRender(() => {
      if (this.autoFocus()) this.field().nativeElement.focus();
    });
  }
  /** Revela o valor (type=password → text). */
  protected readonly reveal = signal(false);
  protected readonly effectiveType = computed(() => (this.type() === 'password' && this.reveal() ? 'text' : this.type()));
  /** Normaliza o input: string vira `patternMask`; `BdlMask` passa direto. */
  protected readonly resolvedMask = computed<BdlMask | null>(() => {
    const m = this.mask();
    if (!m) return null;
    return typeof m === 'string' ? patternMask(m) : m;
  });
  /** Opções do motor Maskito (ou `null` quando não há máscara). */
  protected readonly maskOptions = computed(() => this.resolvedMask()?.options ?? null);
  /** Valor exibido: formata via Maskito quando há máscara (idempotente ao digitar). */
  protected readonly displayValue = computed(() => {
    const opts = this.maskOptions();
    const v = this.value();
    return opts ? maskitoTransform(v, opts) : v;
  });

  /** Desabilitado por input OU por um Reactive Form (`control.disable()`). */
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly classes = computed(() =>
    [
      'bdl-input',
      `bdl-input--${this.size()}`,
      this.isDisabled() ? 'bdl-input--disabled' : '',
      this.error() ? 'bdl-input--error' : '',
      this.positive() ? 'bdl-input--positive' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  protected onInput(e: Event): void {
    const v = (e.target as HTMLInputElement).value;
    this.value.set(v);
    this.valueChange.emit(v);
    const raw = this.unmask(v);
    this.rawValueChange.emit(raw);
    this.onChange(raw);
  }
  protected clear(): void {
    this.value.set('');
    this.valueChange.emit('');
    this.rawValueChange.emit('');
    this.onChange('');
  }
  private unmask(v: string): string {
    return this.resolvedMask()?.unmask?.(v) ?? v;
  }
  protected onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && this.clearable() && this.clearOnEscape()) {
      this.clear();
    }
  }
  protected toggleReveal(): void {
    this.reveal.update((r) => !r);
  }

  /** Leva o foco ao campo: é como um formulário aponta o primeiro erro depois de um envio inválido. */
  focus(): void {
    this.field().nativeElement.focus();
  }

  // ── ControlValueAccessor (formControlName / ngModel) ──
  // O modelo do form recebe o valor LIMPO (unmask); a exibição é mascarada.
  private onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};
  writeValue(v: string | null): void {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
