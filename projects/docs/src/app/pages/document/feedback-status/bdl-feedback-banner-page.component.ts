import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-feedback-banner-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-feedback-banner-page.component.html',
  styleUrl: './bdl-feedback-banner-page.component.scss',
})
export class BdlFeedbackBannerPageComponent {}
