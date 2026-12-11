import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { FollowButton } from '@epogram/bdl/follow-button';

/** Cenários do FollowButton — estados Seguir / Seguindo. */
@Component({
  selector: 'bdl-s-follow-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [FollowButton],
  template: `<div style="display:flex;gap:12px;align-items:center;padding:16px;flex-wrap:wrap">
    <bdl-follow-button [initialFollowing]="false" />
    <bdl-follow-button [initialFollowing]="true" />
  </div>`,
})
export class FollowButtonScenario {}
