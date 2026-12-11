import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-list-item-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-list-item-page.component.html',
  styleUrl: './bdl-display-list-item-page.component.scss',
})
export class BdlDisplayListItemPageComponent {}
