import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-switch-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-switch-page.component.html',
  styleUrl: './bdl-form-switch-page.component.scss',
})
export class BdlFormSwitchPageComponent {
  protected readonly vsCheckCols = ['', 'Switch', 'Check'];
  protected readonly vsCheckRows = [
    ['Behavior', 'Takes immediate effect', 'Takes effect after a button tap'],
    ['Use cases', 'Settings, preferences, control centers', 'Settings, preferences, forms, surveys, terms, and conditions'],
    ['Platform', 'More common on mobile and tablet', 'Common on both web and mobile'],
  ];
}
