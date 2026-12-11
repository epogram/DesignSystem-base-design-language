import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-action-sliding-button-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-action-sliding-button-page.component.html',
  styleUrl: './bdl-action-sliding-button-page.component.scss',
})
export class BdlActionSlidingButtonPageComponent {
  protected readonly thresholdCols = ['Threshold', 'Value'];
  protected readonly thresholdRows = [
    ['Low (Easy)', 'Complete more than 20%'],
    ['High (Hard)', 'Complete more than 80%'],
  ];
}
