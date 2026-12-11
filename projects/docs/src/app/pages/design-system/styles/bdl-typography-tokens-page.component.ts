import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlHeading } from '@epogram/bdl/heading';

@Component({
  selector: 'bdl-typography-tokens-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlHeading],
  templateUrl: './bdl-typography-tokens-page.component.html',
  styleUrl: './bdl-typography-tokens-page.component.scss',
})
export class BdlTypographyTokensPageComponent {}
