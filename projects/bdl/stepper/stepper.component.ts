import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute, output } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlInput } from '@epogram/bdl/input';
import { BdlCheckIndeterminate, BdlPlus } from '@epogram/bdl/icon';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Stepper — clone fiel do `baseui/stepper`. Linha de 139×48 com botão `−`
 * (DecrementButton), o valor (Input central 36×36) e botão `+` (IncrementButton). Os
 * botões são `bdl-button` circle/secondary/compact; decremento desabilita em `minValue`,
 * incremento em `maxValue`. Reusa Button, Input e os ícones CheckIndeterminate/Plus.
 */
@Component({
  selector: 'bdl-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, Button, BdlInput, BdlCheckIndeterminate, BdlPlus],
  styleUrl: './stepper.component.scss',
  template: `
    <bdl-button
      shape="circle"
      kind="secondary"
      size="compact"
      [ariaLabel]="'bdl.stepper.decrement' | translate"
      [disabled]="decDisabled()"
      (buttonClick)="setValue(value() - 1)"
    >
      <bdl-check-indeterminate />
    </bdl-button>
    <bdl-input class="bdl-stepper__input" [value]="display()" [disabled]="disabled()" ariaLabel="value" (valueChange)="onInput($event)" />
    <bdl-button
      shape="circle"
      kind="secondary"
      size="compact"
      [ariaLabel]="'bdl.stepper.increment' | translate"
      [disabled]="incDisabled()"
      (buttonClick)="setValue(value() + 1)"
    >
      <bdl-plus />
    </bdl-button>
  `,
  host: { class: 'bdl-stepper' },
})
export class BdlStepper {
  readonly value = input(0, { transform: numberAttribute });
  readonly minValue = input(0, { transform: numberAttribute });
  readonly maxValue = input<number | undefined>(undefined);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly valueChange = output<number>();

  protected readonly display = computed(() => String(this.value()));
  protected readonly decDisabled = computed(() => this.disabled() || this.value() <= this.minValue());
  protected readonly incDisabled = computed(() => this.disabled() || (this.maxValue() != null && this.value() >= this.maxValue()!));

  protected setValue(v: number): void {
    this.valueChange.emit(v);
  }
  protected onInput(v: string): void {
    const n = Number(v);
    if (!isNaN(n) && (this.maxValue() == null || n <= this.maxValue()!) && n >= this.minValue()) {
      this.valueChange.emit(n);
    }
  }
}
