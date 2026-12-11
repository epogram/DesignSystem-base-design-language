import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ViewEncapsulation,
  computed,
  input,
  signal,
} from '@angular/core';
import { Button, BDL_DISABLED_SOURCE, Kind } from '@epogram/bdl/button';
import {
  BdlArrowDown,
  BdlArrowRight,
  BdlArrowUp,
  BdlChevronRight,
  BdlUpload,
} from '@epogram/bdl/icon';

/** Scenarios portadas de `src/button/__tests__/*.scenario.tsx`. */

const KINDS: Kind[] = ['primary', 'secondary', 'tertiary', 'dangerPrimary', 'dangerSecondary', 'dangerTertiary', 'outline'];
const GRID = 'display:grid;grid-template-columns:minmax(120px,1fr) repeat(5,minmax(180px,1fr));gap:12px;align-items:center;padding:10px';
const HEAD = 'font:var(--bdl-font-LabelMedium);font-weight:600;padding:8px;text-align:center;color:var(--bdl-content-primary)';
const KCELL = 'font:var(--bdl-font-LabelMedium);padding:8px;text-align:left;color:var(--bdl-content-primary)';
const BCELL = 'display:flex;justify-content:center;align-items:center;padding:8px;min-height:60px';

// button.scenario.tsx — grade: cada kind × default/selected/loading/disabled/disabled-loading.
@Component({
  selector: 'bdl-s-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `
    <div style="${GRID}">
      <div style="${HEAD}">Kind</div>
      <div style="${HEAD}">Default</div>
      <div style="${HEAD}">Selected</div>
      <div style="${HEAD}">Loading</div>
      <div style="${HEAD}">Disabled</div>
      <div style="${HEAD}">Disabled Loading</div>
      @for (k of kinds; track k) {
        <div style="${KCELL}">{{ k }}</div>
        <div style="${BCELL}"><bdl-button [kind]="k">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [isSelected]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [isLoading]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [disabled]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [disabled]="true" [isLoading]="true">Move</bdl-button></div>
      }
    </div>
  `,
})
export class ButtonScenario {
  protected readonly kinds = KINDS;
}

// button-sizes.scenario.tsx — mini/compact/default/large (primary).
@Component({
  selector: 'bdl-s-button-sizes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `<div style="display:flex;align-items:center;gap:4px">
    <bdl-button size="mini">Primary</bdl-button>
    <bdl-button size="compact">Primary</bdl-button>
    <bdl-button size="default">Primary</bdl-button>
    <bdl-button size="large">Primary</bdl-button>
  </div>`,
})
export class ButtonSizesScenario {}

// button-sizes-loading.scenario.tsx — pares (normal + loading) por size.
@Component({
  selector: 'bdl-s-button-sizes-loading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `<div style="display:flex;align-items:center;gap:4px">
    <bdl-button size="mini">Mini</bdl-button><bdl-button size="mini" [isLoading]="true">Mini</bdl-button>
    <bdl-button size="compact">Compact</bdl-button><bdl-button size="compact" [isLoading]="true">Compact</bdl-button>
    <bdl-button size="default">Default</bdl-button><bdl-button size="default" [isLoading]="true">Default</bdl-button>
    <bdl-button size="large">Large</bdl-button><bdl-button size="large" [isLoading]="true">Large</bdl-button>
  </div>`,
})
export class ButtonSizesLoadingScenario {}

// button-shapes.scenario.tsx — default / pill (com enhancers) em vários sizes.
@Component({
  selector: 'bdl-s-button-shapes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlUpload, BdlChevronRight],
  template: `
    <h4 style="margin:0 0 8px">shape: default(rectangular)</h4>
    <div style="display:flex;gap:10px;align-items:center;margin:10px 0">
      <bdl-button size="large">Default</bdl-button>
      <bdl-button>Default</bdl-button>
      <bdl-button size="compact">Default</bdl-button>
    </div>
    <h4 style="margin:0 0 8px">shape: pill(rounded)</h4>
    <div style="display:flex;gap:10px;align-items:center;margin:10px 0">
      <bdl-button shape="pill" size="large">Label</bdl-button>
      <bdl-button shape="pill" size="large">
        <bdl-upload bdlStartEnhancer [size]="24" />Label<bdl-chevron-right bdlEndEnhancer [size]="24" />
      </bdl-button>
    </div>
  `,
})
export class ButtonShapesScenario {}

// button-colors.scenario.tsx — colors customizadas sobre fundos.
@Component({
  selector: 'bdl-s-button-colors',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `
    <div style="background:#276ef1;padding:16px"><bdl-button shape="pill" [colors]="{backgroundColor:'#1e54b7',color:'white'}">Label</bdl-button></div>
    <div style="background:#048848;padding:16px"><bdl-button shape="pill" [colors]="{backgroundColor:'#03703c',color:'white'}">Label</bdl-button></div>
    <div style="background:#ffc043;padding:16px"><bdl-button shape="pill" [colors]="{backgroundColor:'#ffe3ac',color:'black'}">Label</bdl-button></div>
    <div style="background:#e11900;padding:16px"><bdl-button shape="pill" [colors]="{backgroundColor:'#ab1300',color:'white'}">Label</bdl-button></div>
  `,
})
export class ButtonColorsScenario {}

// button-circle.scenario.tsx — circle por kind, por size, e com ícone.
@Component({
  selector: 'bdl-s-button-circle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlUpload],
  template: `
    <div style="display:flex;gap:10px">
      <bdl-button shape="circle" kind="primary">GM</bdl-button>
      <bdl-button shape="circle" kind="secondary">GM</bdl-button>
      <bdl-button shape="circle" kind="tertiary">GM</bdl-button>
    </div>
    <br />
    <div style="display:flex;gap:10px;align-items:center">
      <bdl-button shape="circle" size="mini">GM</bdl-button>
      <bdl-button shape="circle" size="compact">GM</bdl-button>
      <bdl-button shape="circle" size="default">GM</bdl-button>
      <bdl-button shape="circle" size="large">GM</bdl-button>
    </div>
    <br />
    <div><bdl-button shape="circle"><bdl-upload [size]="24" /></bdl-button></div>
  `,
})
export class ButtonCircleScenario {}

// button-enhancers.scenario.tsx — start/end enhancers (subset: element type por size).
@Component({
  selector: 'bdl-s-button-enhancers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlArrowRight],
  template: `
    @for (s of sizes; track s.size) {
      <div style="display:flex;margin:16px 0;gap:16px;align-items:center">
        <bdl-button [size]="s.size">Primary</bdl-button>
        <bdl-button [size]="s.size"><bdl-arrow-right bdlStartEnhancer [size]="s.art" />Start Enhancer</bdl-button>
        <bdl-button [size]="s.size"><bdl-arrow-right bdlEndEnhancer [size]="s.art" />End Enhancer</bdl-button>
      </div>
    }
  `,
})
export class ButtonEnhancersScenario {
  protected readonly sizes = [
    { size: 'mini' as const, art: 12 },
    { size: 'compact' as const, art: 16 },
    { size: 'default' as const, art: 20 },
    { size: 'large' as const, art: 24 },
  ];
}

// button-enhancers-compact.scenario.tsx — compact com enhancers.
@Component({
  selector: 'bdl-s-button-enhancers-compact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlArrowRight],
  template: `<div style="display:flex;gap:4px">
    <bdl-button size="compact">Primary</bdl-button>
    <bdl-button size="compact"><bdl-arrow-right bdlStartEnhancer [size]="16" />Start Enhancer</bdl-button>
    <bdl-button size="compact"><bdl-arrow-right bdlEndEnhancer [size]="16" />End Enhancer</bdl-button>
    <bdl-button size="compact"><bdl-arrow-right bdlStartEnhancer [size]="16" />Both<bdl-arrow-right bdlEndEnhancer [size]="16" /></bdl-button>
  </div>`,
})
export class ButtonEnhancersCompactScenario {}

// button-enhancers-loading.scenario.tsx — loading com enhancers.
@Component({
  selector: 'bdl-s-button-enhancers-loading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlArrowRight],
  template: `<div style="display:flex;gap:4px">
    <bdl-button [isLoading]="true">Primary</bdl-button>
    <bdl-button [isLoading]="true"><bdl-arrow-right bdlStartEnhancer [size]="20" />Start Enhancer</bdl-button>
    <bdl-button [isLoading]="true"><bdl-arrow-right bdlEndEnhancer [size]="20" />End Enhancer</bdl-button>
    <bdl-button [isLoading]="true"><bdl-arrow-right bdlStartEnhancer [size]="20" />Both<bdl-arrow-right bdlEndEnhancer [size]="20" /></bdl-button>
  </div>`,
})
export class ButtonEnhancersLoadingScenario {}

// button-width-type.scenario.tsx — hug (default) e fill (300px) com enhancers, por size.
@Component({
  selector: 'bdl-s-button-width-type',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlArrowUp, BdlArrowDown],
  template: `
    <h4 style="margin:0 0 8px">width type: hug(default)</h4>
    @for (s of sizes; track s.size) {
      <div style="margin:16px 0">
        <bdl-button [size]="s.size"><bdl-arrow-down bdlStartEnhancer [size]="s.art" />Notification<bdl-arrow-up bdlEndEnhancer [size]="s.art" /></bdl-button>
      </div>
    }
    <h4 style="margin:0 0 8px">width type: fill (300px)</h4>
    @for (s of sizes; track s.size) {
      <div style="margin:16px 0;width:300px">
        <bdl-button [block]="true" [size]="s.size"><bdl-arrow-down bdlStartEnhancer [size]="s.art" />Notification<bdl-arrow-up bdlEndEnhancer [size]="s.art" /></bdl-button>
      </div>
    }
  `,
})
export class ButtonWidthTypeScenario {
  protected readonly sizes = [
    { size: 'mini' as const, art: 12 },
    { size: 'compact' as const, art: 16 },
    { size: 'default' as const, art: 20 },
    { size: 'large' as const, art: 24 },
  ];
}

// link-buttons.scenario.tsx — grade com href (âncora) por kind.
@Component({
  selector: 'bdl-s-button-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `
    <div style="${GRID}">
      <div style="${HEAD}">Kind</div>
      <div style="${HEAD}">Default</div>
      <div style="${HEAD}">Selected</div>
      <div style="${HEAD}">Loading</div>
      <div style="${HEAD}">Disabled</div>
      <div style="${HEAD}">Disabled Loading</div>
      @for (k of kinds; track k) {
        <div style="${KCELL}">{{ k }}</div>
        <div style="${BCELL}"><bdl-button href="#" [kind]="k">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button href="#" [kind]="k" [isSelected]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button href="#" [kind]="k" [isLoading]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button href="#" [kind]="k" [disabled]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button href="#" [kind]="k" [disabled]="true" [isLoading]="true">Move</bdl-button></div>
      }
    </div>
  `,
})
export class ButtonLinkScenario {
  protected readonly kinds = KINDS;
}

// button-backgroundsafe.scenario.tsx — grade backgroundSafe por kind (sobre fundo).
@Component({
  selector: 'bdl-s-button-background-safe',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `
    <div style="${GRID}">
      <div style="${HEAD}">Kind</div><div style="${HEAD}">Default</div><div style="${HEAD}">Selected</div>
      <div style="${HEAD}">Loading</div><div style="${HEAD}">Disabled</div><div style="${HEAD}">Disabled Loading</div>
      @for (k of kinds; track k) {
        <div style="${KCELL}">{{ k }}</div>
        <div style="${BCELL}"><bdl-button [kind]="k" [backgroundSafe]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [backgroundSafe]="true" [isSelected]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [backgroundSafe]="true" [isLoading]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [backgroundSafe]="true" [disabled]="true">Move</bdl-button></div>
        <div style="${BCELL}"><bdl-button [kind]="k" [backgroundSafe]="true" [disabled]="true" [isLoading]="true">Move</bdl-button></div>
      }
    </div>
  `,
})
export class ButtonBackgroundSafeScenario {
  protected readonly kinds = KINDS;
}

// button-min-hit-area.scenario.tsx — tap (área 48px) por size.
@Component({
  selector: 'bdl-s-button-min-hit-area',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `
    <h4 style="margin:0 0 8px">Tap Min Hit Area (48px)</h4>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <bdl-button size="mini" minHitArea="tap">Mini Tap</bdl-button>
      <bdl-button size="compact" minHitArea="tap">Compact Tap</bdl-button>
      <bdl-button size="default" minHitArea="tap">Default Tap</bdl-button>
    </div>
  `,
})
export class ButtonMinHitAreaScenario {}

// button-a11y.scenario.tsx — texto / ícone (circle, aria-label) / ícone+texto.
@Component({
  selector: 'bdl-s-button-a11y',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlArrowRight],
  template: `
    <div style="margin:16px 0"><bdl-button>Edit</bdl-button></div>
    <div style="margin:16px 0"><bdl-button shape="circle"><bdl-arrow-right /></bdl-button></div>
    <div style="margin:16px 0"><bdl-button>Notification<bdl-arrow-right bdlEndEnhancer [size]="20" /></bdl-button></div>
  `,
})
export class ButtonA11yScenario {}

// button--button-disabled-source — desabilitação vinda de FORA do botão.
//
// `disabled` é `input()`, portanto readonly de fora: uma diretiva ancestral não
// consegue escrevê-lo. `BDL_DISABLED_SOURCE` é o ponto de extensão para isso —
// entra num OR com o `disabled` próprio e alcança todos os botões abaixo.
//
// Uso real: a diretiva de permissão `[appCan]` (domínio Organizations)
// desabilita as ações que o backend recusaria, em vez de escondê-las.
@Directive({
  selector: '[bdlDemoDisabledSource]',
  providers: [{ provide: BDL_DISABLED_SOURCE, useExisting: DemoDisabledSource }],
})
export class DemoDisabledSource {
  readonly bdlDemoDisabledSource = input(false);
  readonly disabled = computed(() => this.bdlDemoDisabledSource());
}

@Component({
  selector: 'bdl-s-button-disabled-source',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, DemoDisabledSource],
  template: `
    <div style="display:flex;flex-direction:column;gap:20px;max-width:560px">
      <label style="display:flex;gap:8px;align-items:center;font-size:14px">
        <input type="checkbox" [checked]="blocked()" (change)="blocked.set(!blocked())" />
        Bloquear pelo ancestral
      </label>

      <div [bdlDemoDisabledSource]="blocked()" style="display:flex;gap:8px;flex-wrap:wrap">
        <bdl-button>Um</bdl-button>
        <bdl-button kind="secondary">Dois</bdl-button>
        <bdl-button kind="tertiary">Três</bdl-button>
      </div>

      <p style="margin:0;font-size:13px;line-height:1.6;opacity:.75">
        A diretiva está no contêiner, não nos botões: um provider alcança todos os
        descendentes. O input <code>disabled</code> de cada botão continua valendo — os
        dois se somam.
      </p>
    </div>
  `,
})
export class ButtonDisabledSourceScenario {
  protected readonly blocked = signal(true);
}
