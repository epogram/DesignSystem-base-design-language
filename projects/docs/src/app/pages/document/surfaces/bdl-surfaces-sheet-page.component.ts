import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-surfaces-sheet-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-surfaces-sheet-page.component.html',
  styleUrl: './bdl-surfaces-sheet-page.component.scss',
})
export class BdlSurfacesSheetPageComponent {}
