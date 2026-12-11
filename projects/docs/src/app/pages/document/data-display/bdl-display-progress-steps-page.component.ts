import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-progress-steps-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-progress-steps-page.component.html',
  styleUrl: './bdl-display-progress-steps-page.component.scss',
})
export class BdlDisplayProgressStepsPageComponent {}
