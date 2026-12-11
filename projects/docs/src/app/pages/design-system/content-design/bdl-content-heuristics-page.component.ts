import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Heuristic {
  readonly term: string;
  readonly desc: string;
}

interface Lens {
  readonly title: string;
  /** Lowercase lens name used inside the intro sentence. */
  readonly name: string;
  readonly focus: string;
  readonly items: readonly Heuristic[];
}

@Component({
  selector: 'bdl-content-heuristics-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-content-heuristics-page.component.html',
  styleUrl: './bdl-content-heuristics-page.component.scss',
})
export class BdlContentHeuristicsPageComponent {
  /** The four lens names, listed in the intro. */
  protected readonly lensNames: readonly string[] = ['Task', 'Voice', 'Substance', 'Presentation'];

  protected readonly lenses: readonly Lens[] = [
    {
      title: 'Task',
      name: 'task',
      focus: 'performance',
      items: [
        { term: 'Actionable', desc: 'Is the content task-focused? Can the user do something with the info?' },
        { term: 'Relevant', desc: 'Is the content related and consequential to the current context?' },
        { term: 'Complete', desc: 'Does the content provide all of the info the user needs?' },
        { term: 'Helpful', desc: 'Does it assist the user in accomplishing their goal?' },
      ],
    },
    {
      title: 'Voice',
      name: 'voice',
      focus: 'expressiveness',
      items: [
        { term: 'Simple', desc: 'Is the content stripped down to its essentials?' },
        { term: 'Clear', desc: 'Is the content understandable to a wide range of users?' },
        { term: 'Empathetic', desc: 'Does the content convey an understanding of the user? Does it make them feel in control?' },
        { term: 'Conversational', desc: 'Does the content sound human and on brand?' },
      ],
    },
    {
      title: 'Substance',
      name: 'substance',
      focus: "the text's essence in context",
      items: [
        { term: 'Organized', desc: 'Is the content structure right for the current moment and overall design?' },
        { term: 'Consistent', desc: 'Does the content align with our content design guidelines?' },
        { term: 'Accurate', desc: 'Is the content factually correct and transparent?' },
        { term: 'Differentiated', desc: 'Is the content unique to its moment? Does it complement the product design and content in other elements of the experience?' },
      ],
    },
    {
      title: 'Presentation',
      name: 'presentation',
      focus: 'transmission and reception',
      items: [
        { term: 'Scannable', desc: "Can the user conduct a quick visual assessment and understand what's happening?" },
        { term: 'Targeted', desc: 'Is the content directed to the right user at the right moment?' },
        { term: 'Equitable', desc: 'Is the content usable by a wide audience with different identities, needs, and abilities?' },
        { term: 'Localizable', desc: 'Do the content and formats adapt to other cultures, locales, and markets?' },
      ],
    },
  ];
}
