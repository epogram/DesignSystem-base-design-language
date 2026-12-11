import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Select } from '@epogram/bdl/select';
import { BdlRadio, BdlRadioGroup } from '@epogram/bdl/radio';

/** Scenarios portadas de `src/radio/__tests__/*.scenario.tsx`. */
const FC_LABEL = 'font:var(--bdl-font-LabelSmall);color:var(--bdl-content-primary);margin-bottom:var(--bdl-sizing-scale300)';

// radio.scenario.tsx — FormControl (aprox.) + StatefulRadioGroup value="2".
@Component({
  selector: 'bdl-s-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlRadio, BdlRadioGroup],
  template: `<div>
    <div style="${FC_LABEL}">Test-label</div>
    <bdl-radio-group value="2" ariaLabel="choose item">
      <bdl-radio value="1">First</bdl-radio>
      <bdl-radio
        value="2"
        description="This is a radio description, it gives a little more in-yo-face context about what this is."
      >
        Second
      </bdl-radio>
      <bdl-radio value="3">Third</bdl-radio>
    </bdl-radio-group>
  </div>`,
})
export class RadioScenario {}

// radio-states.scenario.tsx — default / disabled / error.
@Component({
  selector: 'bdl-s-radio-states',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlRadio, BdlRadioGroup],
  template: `<div>
    <bdl-radio-group name="example1" value="1">
      <bdl-radio value="1">Uber</bdl-radio>
      <bdl-radio value="2">Taxi</bdl-radio>
    </bdl-radio-group>
    <bdl-radio-group name="example2" value="1" disabled>
      <bdl-radio value="1">Uber</bdl-radio>
      <bdl-radio value="2">Taxi</bdl-radio>
    </bdl-radio-group>
    <bdl-radio-group name="example3" value="1" error>
      <bdl-radio value="1">Uber</bdl-radio>
      <bdl-radio value="2">Taxi</bdl-radio>
    </bdl-radio-group>
  </div>`,
})
export class RadioStatesScenario {}

// radio-select.scenario.tsx — FormControl (aprox.) + radio com Select interativo.
@Component({
  selector: 'bdl-s-radio-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlRadio, BdlRadioGroup, Select],
  template: `<div style="max-width:320px">
    <div style="${FC_LABEL}">Test-label</div>
    <bdl-radio-group name="number" align="vertical">
      <bdl-radio value="1">One</bdl-radio>
      <bdl-radio value="2" description="This is a radio description">Two</bdl-radio>
      <bdl-radio value="3">Three</bdl-radio>
      <bdl-radio
        value="4"
        description="This one has a Select that only works with keyboard"
        containsInteractiveElement
      >
        <bdl-select placeholder="Select color" />
      </bdl-radio>
    </bdl-radio-group>
  </div>`,
})
export class RadioSelectScenario {}
