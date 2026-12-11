import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-nav-bottom-navigation-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-nav-bottom-navigation-page.component.html',
  styleUrl: './bdl-nav-bottom-navigation-page.component.scss',
})
export class BdlNavBottomNavigationPageComponent {}
