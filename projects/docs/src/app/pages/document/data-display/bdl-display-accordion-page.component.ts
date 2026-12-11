import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-display-accordion-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-display-accordion-page.component.html',
  styleUrl: './bdl-display-accordion-page.component.scss',
})
export class BdlDisplayAccordionPageComponent {
  protected readonly viewMoreCols = ['', 'Accordion', 'View/read more'];
  protected readonly viewMoreRows = [
    [
      'Definition',
      'An accordion is a container that consists of a heading and a collapsable content area that are one level deep',
      'View more is an interaction that is used to reveal additional content that is initially hidden due to space constraints',
    ],
    [
      'Use case',
      'Accordions are ideal for displaying a set of related information, like FAQ sections, settings options, or categorized content',
      'Often used when the full content is not initially visible due to space constraints or to provide users with a choice to access more details. When users click "view more," the hidden content expands to reveal more information.',
    ],
    [
      'Interaction',
      'Interaction involves clicking or tapping the heading area to expand or collapse its associated content',
      'Interaction involves clicking or tapping on a link or button to toggle content visibility',
    ],
    [
      'Displaying content',
      'Accordions manage content presentation within structured sections',
      'View more interaction typically reveals content that may be longer or more detailed',
    ],
    [
      'Presentation',
      'Accordion panels present content in a visually segmented manner with headings for each section',
      'View more interactions often involve revealing content within a continuous flow',
    ],
    ['Hierarchies', 'Suitable for grouped information', 'Extending content beyond the initial presentation'],
  ];
}
