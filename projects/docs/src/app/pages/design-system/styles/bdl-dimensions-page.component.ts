import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-dimensions-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-dimensions-page.component.html',
  styleUrl: './bdl-dimensions-page.component.scss',
})
export class BdlDimensionsPageComponent {
  protected readonly phoneCols = ['', 'iOS', 'Android'];
  protected readonly phoneRows = [
    ['Status bar height', 'Variable by device', 'Variable by device'],
    ['Nav bar height', '44', '48'],
    ['Left & right margin', '16', '16'],
    ['Artwork column (centered in)', '64', '64'],
  ];
}
