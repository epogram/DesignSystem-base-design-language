import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-corner-radius-token-mapping-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-corner-radius-token-mapping-page.component.html',
  styleUrl: './bdl-corner-radius-token-mapping-page.component.scss',
})
export class BdlCornerRadiusTokenMappingPageComponent {
  protected readonly cornerRadiusCols = ['Name / Value', 'Figma usage', 'iOS', 'Android', 'Web'];
  protected readonly cornerRadiusRows = [
    ['2', 'N/A', 'Coming soon', 'Coming soon', 'theme.radius100'],
    ['4', 'N/A', 'Coming soon', 'Coming soon', 'theme.radius200'],
    ['8', 'N/A', '.small', 'Coming soon', 'theme.radius300'],
    ['12', 'N/A', '.large', 'Coming soon', 'theme.radius400'],
    ['16', 'N/A', 'Coming soon', 'Coming soon', 'theme.radius500'],
  ];
}
