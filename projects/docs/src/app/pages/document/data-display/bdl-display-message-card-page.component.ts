import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-message-card-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-message-card-page.component.html',
  styleUrl: './bdl-display-message-card-page.component.scss',
})
export class BdlDisplayMessageCardPageComponent {}
