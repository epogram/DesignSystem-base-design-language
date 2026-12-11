import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-layout-grids-building-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-layout-grids-building-page.component.html',
  styleUrl: './bdl-layout-grids-building-page.component.scss',
})
export class BdlLayoutGridsBuildingPageComponent {
  /** Guide columns rendered behind each grid figure, per breakpoint. */
  protected readonly cols12 = Array.from({ length: 12 });
  protected readonly cols8 = Array.from({ length: 8 });
  protected readonly cols4 = Array.from({ length: 4 });

  /** Side-nav rows reused across the wireframe diagrams. */
  protected readonly navRows = Array.from({ length: 4 });
}
