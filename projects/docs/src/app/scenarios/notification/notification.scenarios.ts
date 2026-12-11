import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlNotification } from '@epogram/bdl/notification';

// notification.scenario.tsx — 5 notifications (info default, longa, positive, warning, negative).
@Component({
  selector: 'bdl-s-notification',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlNotification],
  template: `<div>
    <bdl-notification>Default info notification</bdl-notification>
    <bdl-notification>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua
    </bdl-notification>
    <bdl-notification kind="positive">Positive notification</bdl-notification>
    <bdl-notification kind="warning">Warning notification</bdl-notification>
    <bdl-notification kind="negative">Negative notification</bdl-notification>
  </div>`,
})
export class NotificationScenario {}
