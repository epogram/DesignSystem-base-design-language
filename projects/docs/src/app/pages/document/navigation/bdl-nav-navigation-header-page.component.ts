import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-nav-navigation-header-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-nav-navigation-header-page.component.html',
  styleUrl: './bdl-nav-navigation-header-page.component.scss',
})
export class BdlNavNavigationHeaderPageComponent {}
