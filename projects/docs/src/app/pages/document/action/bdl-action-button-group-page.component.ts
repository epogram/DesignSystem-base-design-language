import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-action-button-group-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-action-button-group-page.component.html',
  styleUrl: './bdl-action-button-group-page.component.scss',
})
export class BdlActionButtonGroupPageComponent {
  protected readonly comparisonCols = ['Component', 'Use cases'];
  protected readonly comparisonRows = [
    [
      'Segmented control',
      'Making a single choice, filtering the current view, browsing categories, or changing the presentation of the current view',
    ],
    ['Tabs', 'Navigating to new content (new view slides over)'],
    ['Button group', 'Making a choice (single or multiple), filtering current view, triggering new tasks'],
  ];
}
