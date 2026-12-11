import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import {
  BdlCheck,
  BdlDelete,
  BdlIcon,
  BdlPlus,
  BdlUpload,
} from '@epogram/bdl/icon';

/** Scenarios portadas de `src/icon/__tests__/*.scenario.tsx` (a `buttons` depende de Button → adiada). */

// icon-attributes.scenario.tsx — resultado visual: 3 Checks (100px, red) + 1 triângulo (100px, red).
// (No original os 3 Checks são iguais — testam size/$size/override; o 4º é o Upload "tematizado" p/ triângulo.)
@Component({
  selector: 'bdl-s-icon-attributes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCheck, BdlIcon],
  template: `
    <bdl-check [size]="100" color="red" />
    <bdl-check [size]="100" color="red" />
    <bdl-check [size]="100" color="red" />
    <bdl-icon d="M20 19L12 5L4 19H20Z" [size]="100" color="red" title="Triangle" />
  `,
})
export class IconAttributesScenario {}

// icon-overrides.scenario.tsx — X rosa (order:1, após "Stuff") num flex + Plus 54px abaixo.
@Component({
  selector: 'bdl-s-icon-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlDelete, BdlPlus],
  template: `
    <div>
      <div style="display:flex">
        <span style="order:1"><bdl-delete color="pink" /></span>
        Stuff
      </div>
      <div>
        <bdl-plus size="54px" />
      </div>
    </div>
  `,
})
export class IconOverridesScenario {}

// icon-buttons.scenario.tsx — ícone como enhancer do Button (+ string/node/number/array).
@Component({
  selector: 'bdl-s-icon-buttons',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button, BdlUpload],
  template: `
    <div>
      <bdl-button><bdl-upload bdlStartEnhancer [size]="20" />Start Enhancer</bdl-button>
      <br /><br />
      <bdl-button><span bdlStartEnhancer>hello</span>Start Enhancer</bdl-button>
      <br /><br />
      <bdl-button><span bdlStartEnhancer>fn</span>Start Enhancer</bdl-button>
      <br /><br />
      <bdl-button><span bdlStartEnhancer>node</span>Start Enhancer</bdl-button>
      <br /><br />
      <bdl-button>End Enhancer<bdl-upload bdlEndEnhancer [size]="20" /></bdl-button>
      <br /><br />
      <bdl-button>End Enhancer<span bdlEndEnhancer>21</span></bdl-button>
      <br /><br />
      <bdl-button>End Enhancer<span bdlEndEnhancer>ab</span></bdl-button>
      <br /><br />
      <bdl-button><bdl-upload /></bdl-button>
    </div>
  `,
})
export class IconButtonsScenario {}
