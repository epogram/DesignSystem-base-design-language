import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-section-heading-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-section-heading-page.component.html',
  styleUrl: './bdl-display-section-heading-page.component.scss',
})
export class BdlDisplaySectionHeadingPageComponent {}
