import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-progress-bar-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-progress-bar-page.component.html',
  styleUrl: './bdl-display-progress-bar-page.component.scss',
})
export class BdlDisplayProgressBarPageComponent {}
