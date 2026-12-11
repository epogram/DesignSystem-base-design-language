import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-push-notifications-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-push-notifications-page.component.html',
  styleUrl: './bdl-push-notifications-page.component.scss',
})
export class BdlPushNotificationsPageComponent {}
