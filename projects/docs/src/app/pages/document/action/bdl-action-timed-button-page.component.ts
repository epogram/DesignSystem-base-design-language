import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-action-timed-button-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-action-timed-button-page.component.html',
  styleUrl: './bdl-action-timed-button-page.component.scss',
})
export class BdlActionTimedButtonPageComponent {
  protected readonly presetCols = ['Preset', 'Time', 'Note'];
  protected readonly presetRows = [
    ['Short', '30 sec', 'Give the user 30 seconds to read your content and make an informed decision.'],
    ['Medium', '45 sec', 'Give the user 45 seconds to read your content and make an informed decision.'],
    ['Long', '75 sec', 'Give the user 75 seconds to read your content and make an informed decision.'],
    [
      'Custom',
      '8 sec <= custom',
      'You can set a custom duration of the timer, with an absolute minimum of 15 seconds, to ensure most users can make an informed decision and read through the content.',
    ],
  ];
}
