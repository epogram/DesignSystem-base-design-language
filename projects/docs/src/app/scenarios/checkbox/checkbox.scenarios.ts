import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, signal } from '@angular/core';
import { Select } from '@epogram/bdl/select';
import { Checkbox } from '@epogram/bdl/checkbox';
import { BdlHeading, BdlHeadingLevel } from '@epogram/bdl/heading';

/** Scenarios portadas de `src/checkbox/__tests__/*.scenario.tsx`. */
const COL = 'display:flex;flex-direction:column;align-items:flex-start';

// checkbox.scenario.tsx — StatefulCheckbox "click me".
@Component({
  selector: 'bdl-s-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox],
  template: `<label bdlCheckbox>click me</label>`,
})
export class CheckboxScenario {}

// checkbox-states.scenario.tsx — 9 estados estáticos.
@Component({
  selector: 'bdl-s-checkbox-states',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox],
  template: `<div style="${COL}">
    <label bdlCheckbox>Checkbox</label>
    <label bdlCheckbox [checked]="true">Checkbox checked</label>
    <label bdlCheckbox isIndeterminate>Checkbox isIndeterminate</label>
    <label bdlCheckbox disabled>Checkbox disabled</label>
    <label bdlCheckbox disabled [checked]="true">Checkbox disabled checked</label>
    <label bdlCheckbox disabled isIndeterminate>Checkbox disabled isIndeterminate</label>
    <label bdlCheckbox error>Checkbox error</label>
    <label bdlCheckbox error [checked]="true">Checkbox error checked</label>
    <label bdlCheckbox error isIndeterminate>Checkbox error isIndeterminate</label>
  </div>`,
})
export class CheckboxStatesScenario {}

// checkbox-placement.scenario.tsx — top / left / right / bottom.
@Component({
  selector: 'bdl-s-checkbox-placement',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox],
  template: `<div>
    <label bdlCheckbox labelPlacement="top">Label on the top</label>
    <div style="display:flex;justify-content:center;margin:8px 0 8px 12px">
      <label bdlCheckbox labelPlacement="left">Label on the left</label>
      <label bdlCheckbox labelPlacement="right">Label on the right</label>
    </div>
    <label bdlCheckbox labelPlacement="bottom">Label on the bottom</label>
  </div>`,
})
export class CheckboxPlacementScenario {}

// checkbox-indeterminate.scenario.tsx — pai indeterminado + 2 filhos.
@Component({
  selector: 'bdl-s-checkbox-indeterminate',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox],
  template: `<div>
    <label
      bdlCheckbox
      [checked]="all()"
      [isIndeterminate]="indeterminate()"
      (checkedChange)="setAll($event)"
    >
      Indeterminate checkbox if not all subcheckboxes are checked
    </label>
    <div style="padding:var(--bdl-sizing-scale400)">
      <label bdlCheckbox [checked]="c0()" (checkedChange)="c0.set($event)">First subcheckbox</label>
      <label bdlCheckbox [checked]="c1()" (checkedChange)="c1.set($event)">Second subcheckbox</label>
    </div>
  </div>`,
})
export class CheckboxIndeterminateScenario {
  protected readonly c0 = signal(true);
  protected readonly c1 = signal(false);
  protected readonly all = computed(() => this.c0() && this.c1());
  protected readonly indeterminate = computed(() => (this.c0() || this.c1()) && !this.all());
  protected setAll(v: boolean): void {
    this.c0.set(v);
    this.c1.set(v);
  }
}

// checkbox-toggle.scenario.tsx — variantes toggle em coluna 200px.
@Component({
  selector: 'bdl-s-checkbox-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox],
  template: `<div style="width:200px;display:flex;flex-direction:column;gap:12px">
    <label bdlCheckbox checkmarkType="toggle">default unchecked</label>
    <label bdlCheckbox checkmarkType="toggle" [checked]="true">default checked</label>
    <label bdlCheckbox checkmarkType="toggle" disabled>disabled unchecked</label>
    <label bdlCheckbox checkmarkType="toggle" [checked]="true" disabled>disabled checked</label>
    <label bdlCheckbox checkmarkType="toggle" error>error unchecked</label>
    <label bdlCheckbox checkmarkType="toggle" [checked]="true" error>error checked</label>
    <label bdlCheckbox checkmarkType="toggle" [checked]="true">
      long label that should wrap to multiple lines to test how the toggle aligns with the text
    </label>
    <label bdlCheckbox checkmarkType="toggle">stateful toggle</label>
    <label bdlCheckbox checkmarkType="toggle" error>stateful error toggle</label>
  </div>`,
})
export class CheckboxToggleScenario {}

// checkbox-unlabeled.scenario.tsx — StatefulCheckbox só com title.
@Component({
  selector: 'bdl-s-checkbox-unlabeled',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox],
  template: `<label bdlCheckbox title="buy milk"></label>`,
})
export class CheckboxUnlabeledScenario {}

// checkbox-select.scenario.tsx — FormControl (aprox.) + checkbox c/ Select interativo.
@Component({
  selector: 'bdl-s-checkbox-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox, Select],
  template: `<div style="max-width:320px">
    <div style="font:var(--bdl-font-LabelSmall);color:var(--bdl-content-primary);margin-bottom:var(--bdl-sizing-scale300)">
      Test-label
    </div>
    <label bdlCheckbox containsInteractiveElement>
      <bdl-select placeholder="Select color" />
    </label>
  </div>`,
})
export class CheckboxSelectScenario {}

// checkbox-react-hook-form.scenario.tsx — estrutura visual (form behavior é React).
@Component({
  selector: 'bdl-s-checkbox-react-hook-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Checkbox, BdlHeading, BdlHeadingLevel],
  template: `<bdl-heading-level>
    <bdl-heading [styleLevel]="4">React-hook-form</bdl-heading>
    <bdl-heading-level>
      <bdl-heading [styleLevel]="6">Using StatefulCheckbox</bdl-heading>
      <form (submit)="$event.preventDefault()">
        <label bdlCheckbox [checked]="true">Baseweb StatefulCheckbox</label>
        <label>
          <input type="checkbox" checked />
          Native Checkbox
        </label>
        <div><button type="submit">Submit</button></div>
      </form>
      <bdl-heading [styleLevel]="6">Using Checkbox with react-hook-form Controller</bdl-heading>
      <form (submit)="$event.preventDefault()">
        <label bdlCheckbox [checked]="true">Baseweb Checkbox</label>
        <label>
          <input type="checkbox" checked />
          Native Checkbox
        </label>
        <div><button type="submit">Submit</button></div>
      </form>
    </bdl-heading-level>
  </bdl-heading-level>`,
})
export class CheckboxReactHookFormScenario {}
