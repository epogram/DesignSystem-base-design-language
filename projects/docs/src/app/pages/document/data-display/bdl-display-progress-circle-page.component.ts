import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-progress-circle-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-progress-circle-page.component.html',
  styleUrl: './bdl-display-progress-circle-page.component.scss',
})
export class BdlDisplayProgressCirclePageComponent {}
