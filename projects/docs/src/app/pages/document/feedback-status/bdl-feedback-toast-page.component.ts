import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-feedback-toast-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-feedback-toast-page.component.html',
  styleUrl: './bdl-feedback-toast-page.component.scss',
})
export class BdlFeedbackToastPageComponent {}
