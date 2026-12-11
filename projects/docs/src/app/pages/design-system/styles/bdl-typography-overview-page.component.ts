import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-typography-overview-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-typography-overview-page.component.html',
  styleUrl: './bdl-typography-overview-page.component.scss',
})
export class BdlTypographyOverviewPageComponent {
  protected readonly sizeCols = ['Size', 'Paragraph', 'Label', 'Heading', 'Display'];
  protected readonly sizeRows = [
    ['XSmall', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Small', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Medium', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Large', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['X Large', 'No', 'No', 'Yes', 'No'],
    ['XX Large', 'No', 'No', 'Yes', 'No'],
  ];
}
