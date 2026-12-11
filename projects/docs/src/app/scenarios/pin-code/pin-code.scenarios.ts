import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BdlStatefulPinCode } from '@epogram/bdl/pin-code';

// pin-code--pin-code
@Component({
  selector: 'bdl-pc-code-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulPinCode],
  template: `<div style="padding:16px"><bdl-stateful-pin-code /></div>`,
})
export class PinCodeScenario {}

// pin-code--mask
@Component({
  selector: 'bdl-pc-code-mask-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulPinCode],
  template: `
    <div style="padding:16px">
      <bdl-stateful-pin-code mask="*" (valuesChange)="vals.set($event)" />
      <p data-testid="pinCodeValue">password:{{ vals().join(' ') }} </p>
    </div>
  `,
})
export class PinCodeMaskScenario {
  vals = signal<string[]>(['', '', '', '']);
}

// pin-code--sizes
@Component({
  selector: 'bdl-pc-code-sizes-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulPinCode],
  template: `
    <div style="padding:16px;display:flex;flex-direction:column;gap:16px">
      <bdl-stateful-pin-code size="compact" />
      <bdl-stateful-pin-code />
      <bdl-stateful-pin-code size="large" />
    </div>
  `,
})
export class PinCodeSizesScenario {}

// pin-code--states
@Component({
  selector: 'bdl-pc-code-states-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulPinCode],
  template: `
    <div style="padding:16px;display:flex;flex-direction:column;gap:16px">
      <bdl-stateful-pin-code disabled />
      <bdl-stateful-pin-code error />
      <bdl-stateful-pin-code positive />
    </div>
  `,
})
export class PinCodeStatesScenario {}

// pin-code--overrides
@Component({
  selector: 'bdl-pc-code-overrides-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulPinCode],
  template: `
    <div style="padding:16px;background-color:orange;display:inline-flex">
      <bdl-stateful-pin-code style="--bdl-border-opaque:turquoise; --bdl-background-secondary:pink" />
    </div>
  `,
})
export class PinCodeOverridesScenario {}
