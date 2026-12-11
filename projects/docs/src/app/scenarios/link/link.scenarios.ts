import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Link } from '@epogram/bdl/link';

/** Scenario portada de `src/link/__tests__/link.scenario.tsx`.
    `Block font="font450"` (18px/24px/500) = token `LabelLarge`; os links herdam size/lh. */
@Component({
  selector: 'bdl-s-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Link],
  template: `<div style="font:var(--bdl-font-LabelLarge);color:var(--bdl-content-primary)">
    <a bdlLink href="#">I am a Link!</a>
    <br />
    <br />
    <a bdlLink animateUnderline href="#">animate underline</a>
  </div>`,
})
export class LinkScenario {}
