import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-typography-tokens-mono-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-typography-tokens-mono-page.component.html',
  styleUrl: './bdl-typography-tokens-mono-page.component.scss',
})
export class BdlTypographyTokensMonoPageComponent {}
