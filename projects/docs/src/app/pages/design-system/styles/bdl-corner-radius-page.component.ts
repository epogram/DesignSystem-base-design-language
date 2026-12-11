import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-corner-radius-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-corner-radius-page.component.html',
  styleUrl: './bdl-corner-radius-page.component.scss',
})
export class BdlCornerRadiusPageComponent {
  protected readonly crCols = ['Corner radius value', 'Used for'];
  protected readonly crRows = [
    ['16px', 'Large container components like sheets and dialogs'],
    ['12px (default)', 'Medium components like cards, snack bars, banners'],
    ['8px', 'Medium or small components that often live inside others, like buttons or nested components'],
    ['4px', 'Small components like tags'],
  ];
}
