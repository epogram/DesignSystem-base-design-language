import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Spec {
  readonly title: string;
  readonly text: string;
}

interface TransitionPattern {
  readonly id: string;
  readonly title: string;
  readonly relationship: string;
  readonly uses: string;
  /** Indices (0-6) of the schematic IA-tree nodes to highlight. */
  readonly highlight: readonly number[];
  readonly screen: string;
  readonly caption: string;
  readonly desc: readonly string[];
  readonly specs?: readonly Spec[];
  readonly calloutText?: string;
  readonly descAfter?: readonly string[];
  readonly figma?: boolean;
}

@Component({
  selector: 'bdl-transitions-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-transitions-page.component.html',
  styleUrl: './bdl-transitions-page.component.scss',
})
export class BdlTransitionsPageComponent {
  /** Seven nodes of the schematic information-architecture tree (1 root, 3 mid, 3 leaf). */
  protected readonly treeNodes = Array.from({ length: 7 });

  /** Helper sequences for the transition-pattern preview tiles. */
  protected readonly listRows: readonly number[] = [0, 1, 2];
  protected readonly gridCells: readonly unknown[] = Array.from({ length: 9 });

  protected readonly names: readonly string[] = [
    'Context change',
    'Drill forward and back',
    'Slide forward and back',
    'Enter and exit transitions',
    'Continuity transitions',
  ];

  protected readonly patterns: readonly TransitionPattern[] = [
    {
      id: 'context-change',
      title: 'Context change',
      relationship: 'Distant to none.',
      uses: 'Selections from bottom or side navigation.',
      highlight: [1, 2, 3],
      screen: 'Services',
      caption: 'Selecting tabs in a bottom nav uses a context change transition.',
      desc: [
        'The context change transition is commonly used for top-level navigation, but is appropriate for any jump between unrelated content. In other words, if no other relationship-based transition seems appropriate, this pattern should be used over an instant jump for a less jarring experience.',
        'Content from screen A fades out completely before content from screen B fades in. The clean break between screens signals that the user is leaving one area and entering a new one.',
      ],
      specs: [
        {
          title: 'Context change motion spec',
          text: "Outgoing screen content fades from 100%-0% opacity, over 100 ms using linear easing. There's a 100 ms delay before the incoming screen content (or placeholder shimmers) fade up 0%-100% over 200 ms using linear easing. Persistent elements (if any) remain at full opacity throughout the transition.",
        },
      ],
      figma: true,
    },
    {
      id: 'drill',
      title: 'Drill forward and back',
      relationship: 'Parent and child.',
      uses: 'List to sublist, overview to detail.',
      highlight: [0, 1, 4],
      screen: 'Settings',
      caption: 'Selecting a list item from a menu uses a drill transition.',
      desc: [
        'The drill forward and back transition is used to navigate between levels of hierarchy in the information architecture. Common examples include navigating from a list to a sub-list, or navigating from an overview page to a details page.',
        'Screen A shifts to the left as Screen B slides in from the right. The second screen overlaps the first, signaling the entrance of a new level of information. The motion affords that the user can go back with an edge-swipe gesture.',
      ],
      specs: [
        {
          title: 'Drill forward',
          text: 'To drill forward, the outgoing screen shifts to the left along the x-axis by a half screen width using Accelerate/Decelerate easing, Quintic EaseInOut, cubic-bezier(0.83, 0, 0.17, 1) over a 500 ms duration. As it shifts, an overlay fades up over 250 ms using linear easing. The incoming screen enters from the right, and moves along the x-axis, overlapping the first screen and the overlay, coming to rest in the center. This movement also uses Accelerate/Decelerate easing, over a 500 ms duration. The content of the second screen begins fading up at the 150 ms mark, and reaches 100% opacity at 350 ms.',
        },
        {
          title: 'Drill back',
          text: 'To drill back, the screens return to their original positions over a 400 ms duration using Accelerate/Decelerate easing, Quintic EaseInOut, cubic-bezier(0.83, 0, 0.17, 1). The overlay fades back over 250 ms. The outgoing content fades out over a 100 ms duration starting at the 150 ms mark.',
        },
      ],
      figma: true,
    },
    {
      id: 'slide',
      title: 'Slide forward and back',
      relationship: 'Siblings.',
      uses: 'Multi-step flows.',
      highlight: [4, 5, 6],
      screen: 'Share why you love Sweetgreen with others',
      caption: 'Progressing through a rating sequence uses a slide transition.',
      desc: [
        'The slide forward and back transition is used to navigate between views and elements on the same level of hierarchy. Common uses of slide transitions include onboarding flows, and rating sequences.',
        "Screens move horizontally in unison along a flat plane, signaling that they are related parts of a greater whole. The motion affords that the user can drag left and right to navigate forward and back. The length of the flow and the user's position within it can be communicated with progress bars, page controls, or tabs.",
      ],
      specs: [
        {
          title: 'Slide (transition after a tap)',
          text: 'If the slide transition is triggered by a tap, both the outgoing and incoming content changes position along the x-axis using Accelerate/Decelerate easing, Quintic EaseInOut, cubic-bezier(0.83, 0, 0.17, 1). The position change takes 500 ms. As they reposition, outgoing content fades from 100%-0% opacity, and incoming content fades up from 0%-100% over 150 ms using linear easing, beginning 150 ms after the x-position change begins.',
        },
        {
          title: 'Slide (while dragging)',
          text: "If the slide transition is triggered by dragging, the screens move along the x-axis proportionally to the drag gesture. The incoming screen's content fades up over the first 150 ms of the drag.",
        },
        {
          title: 'Slide (snap after drag release)',
          text: "Once the drag is released, the nearest screen snaps to center along the x-axis using Decelerate easing, Quintic EaseOut, cubic-bezier(0.22, 1, 0.36, 1) over 400 ms. The outgoing screen's content fades out over 150 ms starting 150 ms after the release.",
        },
      ],
      figma: true,
    },
    {
      id: 'enter-exit',
      title: 'Enter and exit transitions',
      relationship: 'Shared living-space (roommates!)',
      uses: 'Introduce, dismiss, or change in information or action.',
      highlight: [1, 2, 3],
      screen: 'Orders',
      caption: 'A sheet, a popover, and a banner enter and exit in different ways.',
      desc: [
        'Enter and exit transitions are used to introduce or dismiss elements from view. They may obstruct the view completely (like a full-screen modal), obstruct the view partially (like sheets and dialogs), or become integrated into the view (like a banner.)',
        'There are lots of ways that elements can enter and exit a view. Some Base components have motion and timing built in or defined in their documentation.',
      ],
      calloutText:
        'The Base team is in the process of redefining component motion. In the meantime, reach out to us for any questions about how components should move.',
      descAfter: [
        'When designing the entrance or exit of an element without defined specifications, Base atomic enter and exit patterns should be leveraged.',
      ],
    },
    {
      id: 'continuity',
      title: 'Continuity transitions',
      relationship: 'Very close.',
      uses: 'Hero moments, contextual feedback.',
      highlight: [1, 4],
      screen: 'Restaurants',
      caption: 'Continuity transitions of varied complexity.',
      desc: [
        'Continuity transitions can be used between closely related views. One or more elements persist and/or change to show a direct relationship between the initial and end state of an interaction. By connecting states with motion, users can feel oriented during a change within a view or between two different views.',
        'This type of transition can vary in complexity, and requires custom animation. Continuity transitions can be simple, like a search bar persisting through a view change, or more complex hero moment transitions.',
        'Be sure to discuss plans for custom transitions early with your Engineering partners, and refer to Base choreography to guide animation decisions.',
      ],
    },
  ];
}
