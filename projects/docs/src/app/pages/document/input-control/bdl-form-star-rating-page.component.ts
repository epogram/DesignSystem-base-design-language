import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-star-rating-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-star-rating-page.component.html',
  styleUrl: './bdl-form-star-rating-page.component.scss',
})
export class BdlFormStarRatingPageComponent {
  protected readonly ratingTypeCols = ['Type', 'Interactive Ratings (input)', 'Descriptive Ratings (static)'];
  protected readonly ratingTypeRows = [
    ['Size', 'Large', 'Medium · Small'],
    [
      'Usage',
      'Allow users to input feedback about an experience.',
      'Display existing ratings alongside headings · Display existing ratings alongside labels',
    ],
  ];
}
