import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlButtonGroup } from '@epogram/bdl/button-group';

// button-group--checkbox
@Component({
  selector: 'bdl-bg-checkbox-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group mode="checkbox" [initialState]="{ selected: [0, 1] }">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgCheckboxScenario {}

// button-group--radio
@Component({
  selector: 'bdl-bg-radio-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgRadioScenario {}

// button-group--kinds
@Component({
  selector: 'bdl-bg-kinds-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <h2 style="font:700 28px/36px var(--bdl-font-family);margin:0 0 16px">Kind variants</h2>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:0 0 8px">Kind: default(secondary)</h5>
    <bdl-button-group mode="radio">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Kind: tertiary</h5>
    <bdl-button-group mode="radio" kind="tertiary">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Kind: outline</h5>
    <bdl-button-group mode="radio" kind="outline">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgKindsScenario {}

// button-group--sizes
@Component({
  selector: 'bdl-bg-sizes-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group mode="radio" size="compact">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <bdl-button-group mode="radio" size="default" style="margin-top:8px;display:flex">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <bdl-button-group mode="radio" size="large" style="margin-top:8px;display:flex">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgSizesScenario {}

// button-group--selected (controlled via selected prop)
@Component({
  selector: 'bdl-bg-selected-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group kind="primary" [selected]="0">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <bdl-button-group kind="secondary" [selected]="0" style="margin-top:8px;display:flex">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <bdl-button-group kind="tertiary" [selected]="0" style="margin-top:8px;display:flex">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgSelectedScenario {}

// button-group--disabled
@Component({
  selector: 'bdl-bg-disabled-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group kind="primary" [disabled]="true">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <bdl-button-group kind="secondary" [disabled]="true" style="margin-top:8px;display:flex">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <bdl-button-group kind="tertiary" [disabled]="true" style="margin-top:8px;display:flex">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgDisabledScenario {}

// button-group--pill
@Component({
  selector: 'bdl-bg-pill-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group shape="pill" mode="radio" [initialState]="{ selected: 0 }">
      <bdl-button>Some label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Some longer label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgPillScenario {}

// button-group--wrap
@Component({
  selector: 'bdl-bg-wrap-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <h2 style="font:700 28px/36px var(--bdl-font-family);margin:0 0 16px">Wrap variants</h2>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:0 0 8px">Wrap not passed</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }">
      @for (i of ten; track i) { <bdl-button>Label</bdl-button> }
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Wrap: false</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" [wrap]="false">
      @for (i of ten; track i) { <bdl-button>Label</bdl-button> }
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Wrap: false(constrained container width 300px)</h5>
    <div style="width:300px">
      <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" [wrap]="false">
        @for (i of ten; track i) { <bdl-button>Label</bdl-button> }
      </bdl-button-group>
    </div>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Wrap: true</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" [wrap]="true">
      @for (i of ten; track i) { <bdl-button>Label</bdl-button> }
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Wrap: true(xSmall button group has larger vertical gap)</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" [wrap]="true" size="xSmall">
      @for (i of twenty; track i) { <bdl-button>Label</bdl-button> }
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Wrap: true(constrained container width 300px)</h5>
    <div style="width:300px">
      <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" [wrap]="true">
        @for (i of ten; track i) { <bdl-button>Label</bdl-button> }
      </bdl-button-group>
    </div>
  `,
})
export class BgWrapScenario {
  ten = Array.from({ length: 10 }, (_, i) => i);
  twenty = Array.from({ length: 20 }, (_, i) => i);
}

// button-group--padding (overrides bgcolor = React API → approximated without bg)
@Component({
  selector: 'bdl-bg-padding-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <h2 style="font:700 28px/36px var(--bdl-font-family);margin:0 0 16px">Padding variants</h2>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:0 0 8px">Padding: default</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" padding="default">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Padding: none</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" padding="none">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Padding: custom</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: 0 }" padding="custom"
      style="--bdl-bg-pad-custom: 40px">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgPaddingScenario {}

// button-group--a11y
@Component({
  selector: 'bdl-bg-a11y-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <h2 style="font:700 28px/36px var(--bdl-font-family);margin:0 0 16px">Button group A11y</h2>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:0 0 8px">Actionable button group</h5>
    <bdl-button-group>
      <bdl-button>Label1</bdl-button>
      <bdl-button>Label2</bdl-button>
      <bdl-button>Label3</bdl-button>
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Checkbox button group</h5>
    <bdl-button-group mode="checkbox" [initialState]="{ selected: [1] }">
      <bdl-button>Checkbox1</bdl-button>
      <bdl-button>Checkbox2</bdl-button>
      <bdl-button>Checkbox3</bdl-button>
    </bdl-button-group>
    <h5 style="font:700 20px/28px var(--bdl-font-family);margin:16px 0 8px">Radio button group</h5>
    <bdl-button-group mode="radio" [initialState]="{ selected: [1] }">
      <bdl-button>Radio1</bdl-button>
      <bdl-button>Radio2</bdl-button>
      <bdl-button>Radio3</bdl-button>
    </bdl-button-group>
  `,
})
export class BgA11yScenario {}

// button-group--selected-disabled
@Component({
  selector: 'bdl-bg-selected-disabled-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    @for (combo of combos; track combo.kind) {
      <bdl-button-group [kind]="combo.kind" [selected]="0" [disabled]="true"
        [style.marginTop]="'8px'" [style.display]="'flex'">
        <bdl-button>Label</bdl-button>
        <bdl-button>Label</bdl-button>
        <bdl-button>Label</bdl-button>
      </bdl-button-group>
    }
    @for (combo of combos; track combo.kind + '1') {
      <bdl-button-group [kind]="combo.kind" [selected]="1" [disabled]="true"
        [style.marginTop]="'8px'" [style.display]="'flex'">
        <bdl-button>Label</bdl-button>
        <bdl-button>Label</bdl-button>
        <bdl-button>Label</bdl-button>
      </bdl-button-group>
    }
  `,
})
export class BgSelectedDisabledScenario {
  combos = [{ kind: 'primary' as const }, { kind: 'secondary' as const }, { kind: 'tertiary' as const }];
}

// button-group--overrides (React style overrides → approximated without bg)
@Component({
  selector: 'bdl-bg-overrides-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonGroup, Button],
  template: `
    <bdl-button-group mode="checkbox" [initialState]="{ selected: [0, 1] }">
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
      <bdl-button>Label</bdl-button>
    </bdl-button-group>
  `,
})
export class BgOverridesScenario {}
