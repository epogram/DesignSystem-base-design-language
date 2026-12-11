import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-layout-grids-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-layout-grids-page.component.html',
  styleUrl: './bdl-layout-grids-page.component.scss',
})
export class BdlLayoutGridsPageComponent {
  /** 12 guide columns rendered behind each grid figure. */
  protected readonly columns = Array.from({ length: 12 });

  protected readonly breakpointCols = ['Grid', 'Range (px)'];
  protected readonly breakpointRows = [
    ['Default', '0 – 319'],
    ['Small', '320 – 599'],
    ['Medium', '600 – 1135'],
    ['Large', '1136+'],
  ];

  protected readonly subgridCols = ['Area', 'Range (px)'];
  protected readonly subgridRows = [
    ['Default / Margins off', '0 – 319'],
    ['Small / Margins off', '320 – 599'],
    ['Medium / Margins off', '600 – 1135'],
    ['Large / Margins off', '1136+'],
  ];
}
