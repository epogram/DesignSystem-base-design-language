import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-screen-reader-content-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-screen-reader-content-page.component.html',
  styleUrl: './bdl-pi-screen-reader-content-page.component.scss',
})
export class BdlPiScreenReaderContentPageComponent {}
