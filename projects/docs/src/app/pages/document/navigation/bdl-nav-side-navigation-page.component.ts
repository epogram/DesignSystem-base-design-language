import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-nav-side-navigation-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-nav-side-navigation-page.component.html',
  styleUrl: './bdl-nav-side-navigation-page.component.scss',
})
export class BdlNavSideNavigationPageComponent {}
