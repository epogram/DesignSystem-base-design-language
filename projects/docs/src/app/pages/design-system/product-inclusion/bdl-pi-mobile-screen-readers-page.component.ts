import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-mobile-screen-readers-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-mobile-screen-readers-page.component.html',
  styleUrl: './bdl-pi-mobile-screen-readers-page.component.scss',
})
export class BdlPiMobileScreenReadersPageComponent {}
