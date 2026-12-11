import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-nav-page-controls-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-nav-page-controls-page.component.html',
  styleUrl: './bdl-nav-page-controls-page.component.scss',
})
export class BdlNavPageControlsPageComponent {}
