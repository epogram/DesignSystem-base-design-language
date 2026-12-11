import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-feedback-dialog-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-feedback-dialog-page.component.html',
  styleUrl: './bdl-feedback-dialog-page.component.scss',
})
export class BdlFeedbackDialogPageComponent {}
