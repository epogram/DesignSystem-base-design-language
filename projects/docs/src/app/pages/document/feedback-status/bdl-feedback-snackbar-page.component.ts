import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-feedback-snackbar-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-feedback-snackbar-page.component.html',
  styleUrl: './bdl-feedback-snackbar-page.component.scss',
})
export class BdlFeedbackSnackbarPageComponent {}
