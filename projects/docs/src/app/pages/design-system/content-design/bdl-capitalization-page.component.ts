import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-capitalization-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-capitalization-page.component.html',
  styleUrl: './bdl-capitalization-page.component.scss',
})
export class BdlCapitalizationPageComponent {
  /** Two example trips shown in the "Your trips" phone mockups. */
  protected readonly trips = [
    { date: '1/15/23, 1:13PM', code: 'BM7Y9H4', price: '$8.15' },
    { date: '1/15/23, 1:13PM', code: 'BM7Y9H4', price: '$8.15' },
  ];
}
