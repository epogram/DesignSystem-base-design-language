import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ButtonLike } from '@epogram/bdl/button-like';

/** Cenários do ButtonLike — não curtido / curtido. */
@Component({
  selector: 'bdl-s-button-like',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonLike],
  template: `<div style="display:flex;gap:12px;align-items:center;padding:16px">
    <bdl-button-like [liked]="false" [count]="1247" />
    <bdl-button-like [liked]="true" [count]="1248" />
  </div>`,
})
export class ButtonLikeScenario {}
