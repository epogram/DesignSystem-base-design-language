import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-segmented-control-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-segmented-control-page.component.html',
  styleUrl: './bdl-form-segmented-control-page.component.scss',
})
export class BdlFormSegmentedControlPageComponent {
  protected readonly useCaseCols = ['Use case', 'Example'];
  protected readonly useCaseRows = [
    ['Switch the presentation format of a view', '[ Grid | List ]'],
    ['Filter a view', '[ Days | Weeks | Months ]'],
    ['Browse between content in a view', '[ Pharmacy | Convenience ]'],
    ['Make a single selection used in place of a radio button or dropdown', 'Tip your courier [ 15% | 20% | 30% ]'],
  ];

  protected readonly comparisonCols = ['Component', 'Use cases'];
  protected readonly comparisonRows = [
    [
      'Segmented control',
      'Making a single choice, filtering, browsing categories, or changing the presentation of the current view',
    ],
    ['Tabs', 'Navigating to new content (new view slides over)'],
    ['Button group', 'Making a choice (single or multiple), filtering current view, triggering new tasks'],
  ];
}
