import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-alternative-text-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-alternative-text-page.component.html',
  styleUrl: './bdl-pi-alternative-text-page.component.scss',
})
export class BdlPiAlternativeTextPageComponent {}
