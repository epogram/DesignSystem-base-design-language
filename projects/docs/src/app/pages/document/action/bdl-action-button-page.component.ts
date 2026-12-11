import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-action-button-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-action-button-page.component.html',
  styleUrl: './bdl-action-button-page.component.scss',
})
export class BdlActionButtonPageComponent {
  protected readonly contentVariantCols = ['Content variants', 'Description'];
  protected readonly contentVariantRows = [
    ['Label only', 'Label without artwork'],
    [
      'With leading artwork',
      'Artwork before the label that reinforces the label\'s meaning. For example, a heart icon with a "Favorite" label',
    ],
    [
      'With trailing artwork',
      'Artwork after the label. Place artwork after the label when it indicates what happens next or that more options are available. For example, a button that opens a menu with more options might use a down caret',
    ],
    ['With leading and trailing artwork', 'Artwork on both sides of the label'],
    ['Artwork only', 'Artwork without a label'],
  ];

  protected readonly buttonTypeCols = ['Button types', 'Use for'];
  protected readonly buttonTypeRows = [
    ['Primary', 'The main action on a screen. Use one primary action per screen.'],
    ['Secondary', 'Supporting actions that appear alongside with other content'],
    ['Tertiary', 'Low-emphasis or dismissive actions such as cancel, dismiss, or skip'],
    ['Outline', 'Actions only available within button groups'],
    ['OnBrand', 'Branded experiences such as membership'],
  ];

  protected readonly variantCols = ['Variants', 'Use for'];
  protected readonly variantRows = [
    ['Default', 'Standard actions'],
    ['Danger', 'Destructive actions such as delete or remove'],
  ];
}
