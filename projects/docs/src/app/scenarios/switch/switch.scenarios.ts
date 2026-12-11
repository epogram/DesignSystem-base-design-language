import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Switch } from '@epogram/bdl/switch';

/** Scenarios portadas de `src/switch/__tests__/*.scenario.tsx`. */
const WRAP = 'display:flex;flex-direction:column;gap:8px;align-items:flex-start';
const LONG = 'This is a long text. This is a long text. This is a long text. This is a long text. This is a long text.';

// switch.scenario.tsx — stateful "click me" + texto longo em 200px.
@Component({
  selector: 'bdl-s-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}">
    <label bdlSwitch>click me</label>
    <div style="width:200px"><label bdlSwitch>${LONG}</label></div>
  </div>`,
})
export class SwitchScenario {}

// switch-auto-focus.scenario.tsx — stateful autoFocus.
@Component({
  selector: 'bdl-s-switch-auto-focus',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}"><label bdlSwitch autoFocus>click me(auto focus)</label></div>`,
})
export class SwitchAutoFocusScenario {}

// switch-disabled.scenario.tsx — disabled + enabled.
@Component({
  selector: 'bdl-s-switch-disabled',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}">
    <label bdlSwitch disabled>Disabled Switch</label>
    <label bdlSwitch>Enabled Switch</label>
  </div>`,
})
export class SwitchDisabledScenario {}

// switch-placement.scenario.tsx — label à esquerda / à direita.
@Component({
  selector: 'bdl-s-switch-placement',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}">
    <label bdlSwitch labelPlacement="left">Label on the left</label>
    <label bdlSwitch labelPlacement="right">Label on the right</label>
  </div>`,
})
export class SwitchPlacementScenario {}

// switch-sizes.scenario.tsx — default/small × unchecked, checked, checked+showIcon.
@Component({
  selector: 'bdl-s-switch-sizes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}">
    <label bdlSwitch size="default">default</label>
    <label bdlSwitch size="small">small</label>
    <label bdlSwitch size="default" [checked]="true">default</label>
    <label bdlSwitch size="small" [checked]="true">small</label>
    <label bdlSwitch size="default" [checked]="true" showIcon>default</label>
    <label bdlSwitch size="small" [checked]="true" showIcon>small</label>
  </div>`,
})
export class SwitchSizesScenario {}

// switch-states.scenario.tsx — unchecked, checked, checked+icon, disabled, disabled+checked.
@Component({
  selector: 'bdl-s-switch-states',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}">
    <label bdlSwitch>Switch</label>
    <label bdlSwitch [checked]="true">Switch checked</label>
    <label bdlSwitch [checked]="true" showIcon>Switch checked(show checkmark icon)</label>
    <label bdlSwitch disabled>Switch disabled</label>
    <label bdlSwitch disabled [checked]="true">Switch disabled checked</label>
  </div>`,
})
export class SwitchStatesScenario {}

// switch-unlabeled.scenario.tsx — stateful aria-label, sem children.
@Component({
  selector: 'bdl-s-switch-unlabeled',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Switch],
  template: `<div style="${WRAP}"><label bdlSwitch ariaLabel="Enable notifications"></label></div>`,
})
export class SwitchUnlabeledScenario {}
