import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-text-messages-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-text-messages-page.component.html',
  styleUrl: './bdl-text-messages-page.component.scss',
})
export class BdlTextMessagesPageComponent {}
