import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-surfaces-modal-full-screen-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-surfaces-modal-full-screen-page.component.html',
  styleUrl: './bdl-surfaces-modal-full-screen-page.component.scss',
})
export class BdlSurfacesModalFullScreenPageComponent {}
