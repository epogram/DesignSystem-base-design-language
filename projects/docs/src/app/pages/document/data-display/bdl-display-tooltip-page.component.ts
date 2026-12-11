import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-tooltip-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-tooltip-page.component.html',
  styleUrl: './bdl-display-tooltip-page.component.scss',
})
export class BdlDisplayTooltipPageComponent {}
