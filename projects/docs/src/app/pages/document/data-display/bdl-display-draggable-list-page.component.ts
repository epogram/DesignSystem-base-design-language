import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-draggable-list-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-draggable-list-page.component.html',
  styleUrl: './bdl-display-draggable-list-page.component.scss',
})
export class BdlDisplayDraggableListPageComponent {}
