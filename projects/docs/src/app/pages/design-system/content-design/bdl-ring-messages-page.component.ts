import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-ring-messages-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-ring-messages-page.component.html',
  styleUrl: './bdl-ring-messages-page.component.scss',
})
export class BdlRingMessagesPageComponent {}
