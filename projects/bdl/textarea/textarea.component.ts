import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  forwardRef,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type TextareaSize = 'mini' | 'compact' | 'default' | 'large';
export type TextareaResize = 'none' | 'both' | 'horizontal' | 'vertical';

/**
 * Textarea — clone de `baseui/textarea`. Reusa o styling do Input (getRootStyles/getInputStyles)
 * num `<textarea>`. `size`, `error`/`positive`/`disabled`, `resize` (none/both/...). Nenhum token novo.
 *
 * Implementa `ControlValueAccessor` (igual ao `BdlInput`) para funcionar com
 * `formControlName`/`ngModel` — o `(ngModelChange)` só propaga porque o `onChange`
 * é chamado no `onInput`.
 */
@Component({
  selector: 'bdl-textarea',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../input/input.component.scss', './textarea.component.scss'],
  template: `
    <div class="bdl-input" [class]="cls()" data-baseweb="textarea" [style.width]="rootWidth()">
      <div class="bdl-input__root">
        <div class="bdl-input__container">
          <textarea
            class="bdl-input__field bdl-textarea__field"
            [value]="value()"
            [attr.placeholder]="placeholder() || null"
            [attr.rows]="rows()"
            [attr.maxlength]="maxlength() ?? null"
            [disabled]="isDisabled()"
            [attr.aria-invalid]="error() || null"
            [attr.aria-label]="ariaLabel() || null"
            [style.resize]="resize()"
            (input)="onInput($event)"
            (blur)="onTouched()"
          ></textarea>
        </div>
      </div>
    </div>
  `,
  host: { style: 'display:block' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BdlTextarea), multi: true }],
})
export class BdlTextarea implements ControlValueAccessor {
  readonly value = linkedSignal(() => this.valueIn());
  readonly valueIn = input('', { alias: 'value' });
  readonly placeholder = input<string>('');
  readonly size = input<TextareaSize>('default');
  readonly resize = input<TextareaResize>('none');
  readonly rows = input<number>(3);
  readonly maxlength = input<number | undefined>(undefined);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  /** Nome acessível do campo: o `<label for>` de fora não alcança o `<textarea>` de dentro. */
  readonly ariaLabel = input<string>();

  readonly valueChange = output<string>();

  protected readonly rootWidth = computed(() => (this.resize() !== 'none' ? 'fit-content' : '100%'));

  /** Desabilitado por input OU por um Reactive Form (`control.disable()`). */
  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  protected readonly cls = computed(() =>
    [
      'bdl-input--' + this.size(),
      this.error() ? 'bdl-input--error' : '',
      this.positive() ? 'bdl-input--positive' : '',
      this.isDisabled() ? 'bdl-input--disabled' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  protected onInput(e: Event): void {
    const v = (e.target as HTMLTextAreaElement).value;
    this.value.set(v);
    this.valueChange.emit(v);
    this.onChange(v);
  }

  // ── ControlValueAccessor (formControlName / ngModel) ──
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
