import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-text-resizing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-text-resizing-page.component.html',
  styleUrl: './bdl-pi-text-resizing-page.component.scss',
})
export class BdlPiTextResizingPageComponent {}
