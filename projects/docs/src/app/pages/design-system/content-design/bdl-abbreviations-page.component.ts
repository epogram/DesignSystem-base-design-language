import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-abbreviations-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-abbreviations-page.component.html',
  styleUrl: './bdl-abbreviations-page.component.scss',
})
export class BdlAbbreviationsPageComponent {}
