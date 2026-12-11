import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-action-button-dock-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-action-button-dock-page.component.html',
  styleUrl: './bdl-action-button-dock-page.component.scss',
})
export class BdlActionButtonDockPageComponent {}
