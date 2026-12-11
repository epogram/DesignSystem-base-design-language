import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';

export type RadioAlign = 'vertical' | 'horizontal';
export type RadioLabelPlacement = 'top' | 'right' | 'bottom' | 'left';

/**
 * RadioGroup — clone fiel de `baseui/radio` (RadioGroupRoot). `<div role="radiogroup">`
 * que distribui `value`/`name`/`align`/`disabled`/`error` aos `bdl-radio` filhos via DI.
 * Controlado ou stateful (`value`/`valueChange`).
 */
@Component({
  selector: 'bdl-radio-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './radio.component.scss',
  template: `<ng-content />`,
  host: {
    role: 'radiogroup',
    '[attr.aria-label]': 'ariaLabel() || null',
    '[attr.aria-invalid]': 'error() || null',
    '[class]': 'hostClass()',
  },
})
export class BdlRadioGroup {
  readonly value = input<string>();
  readonly name = input<string>();
  readonly align = input<RadioAlign>('vertical');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string>();
  readonly valueChange = output<string>();

  /** Estado interno (segue `value`; alterável p/ uso stateful). */
  readonly valueState = linkedSignal(() => this.value());

  protected readonly hostClass = computed(
    () =>
      'bdl-radio-group' +
      (this.align() === 'horizontal' ? ' bdl-radio-group--horizontal' : '') +
      (this.disabled() ? ' bdl-radio-group--disabled' : ''),
  );

  select(v: string): void {
    this.valueState.set(v);
    this.valueChange.emit(v);
  }
}

/**
 * Radio — clone fiel de `baseui/radio` (Radio). `<label>` com RadioMarkOuter/Inner +
 * `<input type=radio>` oculto + Label projetado + Description opcional. `checked` derivado
 * do `value` do grupo (injetado); estados hover/active/focus-visible via CSS; cores via
 * tokens `tick*` (reusa o Checkbox — nenhum token novo). Keyboard/roving via radios nativos.
 */
@Component({
  selector: 'bdl-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './radio.component.scss',
  template: `
    <label class="bdl-radio__root" data-baseweb="radio">
      <div class="bdl-radio__outer"><div class="bdl-radio__inner"></div></div>
      <input
        class="bdl-radio__input"
        type="radio"
        [checked]="checked()"
        [disabled]="effDisabled()"
        [attr.name]="name() || null"
        [attr.value]="value()"
        [attr.aria-invalid]="effError() || null"
        (change)="onChange()"
        (click)="$event.stopPropagation()"
      />
      <div class="bdl-radio__label" (click)="onLabelClick($event)"><ng-content /></div>
    </label>
    @if (description()) {
      <div class="bdl-radio__description">{{ description() }}</div>
    }
  `,
  host: { '[class]': 'hostClass()' },
})
export class BdlRadio {
  private readonly group = inject(BdlRadioGroup);

  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly description = input<string>();
  readonly labelPlacement = input<RadioLabelPlacement>('right');
  readonly containsInteractiveElement = input(false, { transform: booleanAttribute });

  protected readonly checked = computed(() => this.group.valueState() === this.value());
  protected readonly effDisabled = computed(() => this.group.disabled() || this.disabled());
  protected readonly effError = computed(() => this.group.error());
  protected readonly horizontal = computed(() => this.group.align() === 'horizontal');
  protected readonly name = computed(() => this.group.name());

  protected readonly hostClass = computed(() =>
    [
      'bdl-radio',
      'bdl-radio--place-' + this.labelPlacement(),
      this.checked() ? 'bdl-radio--checked' : '',
      this.effError() ? 'bdl-radio--error' : '',
      this.effDisabled() ? 'bdl-radio--disabled' : '',
      this.horizontal() ? 'bdl-radio--horizontal' : '',
      this.description() ? 'bdl-radio--has-desc' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  protected onChange(): void {
    this.group.select(this.value());
  }

  protected onLabelClick(e: Event): void {
    if (this.containsInteractiveElement()) e.preventDefault();
  }
}
