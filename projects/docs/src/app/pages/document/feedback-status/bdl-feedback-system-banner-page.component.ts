import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-feedback-system-banner-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-feedback-system-banner-page.component.html',
  styleUrl: './bdl-feedback-system-banner-page.component.scss',
})
export class BdlFeedbackSystemBannerPageComponent {}
