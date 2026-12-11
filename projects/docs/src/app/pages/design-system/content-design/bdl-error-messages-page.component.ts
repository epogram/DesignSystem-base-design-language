import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-error-messages-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-error-messages-page.component.html',
  styleUrl: './bdl-error-messages-page.component.scss',
})
export class BdlErrorMessagesPageComponent {}
