import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-content-design-overview-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-content-design-overview-page.component.html',
  styleUrl: './bdl-content-design-overview-page.component.scss',
})
export class BdlContentDesignOverviewPageComponent {}
