import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-nav-breadcrumbs-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-nav-breadcrumbs-page.component.html',
  styleUrl: './bdl-nav-breadcrumbs-page.component.scss',
})
export class BdlNavBreadcrumbsPageComponent {}
