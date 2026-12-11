import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { AspectRatioBox, AspectRatioBoxBody } from '@epogram/bdl/aspect-ratio-box';

/** Scenario portada de `src/aspect-ratio-box/__tests__/aspect-ratio-box.scenario.tsx`.
    Body com flex centralizado + borda 2px grey (props/overrides do original → style inline). */
const BODY = 'display:flex;align-items:center;justify-content:center;border:2px solid grey';

@Component({
  selector: 'bdl-s-aspect-ratio-box',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [AspectRatioBox, AspectRatioBoxBody],
  template: `
    <bdl-aspect-ratio-box>
      <bdl-aspect-ratio-box-body style="${BODY}">Square by default</bdl-aspect-ratio-box-body>
    </bdl-aspect-ratio-box>
    <bdl-aspect-ratio-box [aspectRatio]="16 / 9">
      <bdl-aspect-ratio-box-body style="${BODY}">16:9 aspect ratio</bdl-aspect-ratio-box-body>
    </bdl-aspect-ratio-box>
  `,
})
export class AspectRatioBoxScenario {}
