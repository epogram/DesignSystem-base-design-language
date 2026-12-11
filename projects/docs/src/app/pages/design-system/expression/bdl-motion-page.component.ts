import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BdlIcon } from '@epogram/bdl/icon';

interface Principle {
  readonly term: string;
  readonly desc: string;
}

interface SettingsRow {
  readonly icon: string;
  readonly title: string;
  readonly sub: string;
}

interface DoDont {
  readonly title: string;
  readonly desc: string;
  readonly do: string;
  readonly dont: string;
}

interface AtomicPattern {
  readonly name: string;
  readonly desc: string;
  readonly enter: readonly string[];
  readonly exit?: readonly string[];
  /** Single-column spec (transformation patterns). */
  readonly spec?: readonly string[];
}

@Component({
  selector: 'bdl-motion-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlIcon],
  templateUrl: './bdl-motion-page.component.html',
  styleUrl: './bdl-motion-page.component.scss',
})
export class BdlMotionPageComponent {
  /** Back arrow + chevron glyphs for the reduced-motion phone mock. */
  protected readonly backPath =
    'M6.29289 11.2929C5.90237 11.6834 5.90237 12.3166 6.29289 12.7071L10.2929 16.7071C10.6834 17.0976 11.3166 17.0976 11.7071 16.7071C12.0976 16.3166 12.0976 15.6834 11.7071 15.2929L9.41421 13H17C17.5523 13 18 12.5523 18 12C18 11.4477 17.5523 11 17 11H9.41421L11.7071 8.70711C12.0976 8.31658 12.0976 7.68342 11.7071 7.29289C11.3166 6.90237 10.6834 6.90237 10.2929 7.29289L6.29289 11.2929Z';
  protected readonly chevronPath =
    'M9.29289 7.29289C8.90237 7.68342 8.90237 8.31658 9.29289 8.70711L12.5858 12L9.29289 15.2929C8.90237 15.6834 8.90237 16.3166 9.29289 16.7071C9.68342 17.0976 10.3166 17.0976 10.7071 16.7071L14.7071 12.7071C14.8946 12.5196 15 12.2652 15 12C15 11.7348 14.8946 11.4804 14.7071 11.2929L10.7071 7.29289C10.3166 6.90237 9.68342 6.90237 9.29289 7.29289Z';

  /** Rows of the Settings screen used in the reduced-motion crossfade example. */
  protected readonly settingsRows: readonly SettingsRow[] = [
    { icon: 'M11.3 3.3a1 1 0 0 1 1.4 0l8 8A1 1 0 0 1 20 13h-1v6a1 1 0 0 1-1 1h-4v-5h-4v5H6a1 1 0 0 1-1-1v-6H4a1 1 0 0 1-.7-1.7l8-8Z', title: 'Home', sub: '1008 Ravenscourt Ave' },
    { icon: 'M4 7C2.9 7 2 7.9 2 9V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V9C22 7.9 21.1 7 20 7H16V5C16 3.9 15.1 3 14 3H10C8.9 3 8 3.9 8 5V7H4ZM10 5H14V7H10V5Z', title: 'Work', sub: '1455 3rd St' },
    { icon: 'M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z', title: 'Shortcuts', sub: 'Manage saved locations' },
    { icon: 'M12 2C9.79 2 8 3.79 8 6V9H7C5.9 9 5 9.9 5 11V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V11C19 9.9 18.1 9 17 9H16V6C16 3.79 14.21 2 12 2ZM12 4C13.1 4 14 4.9 14 6V9H10V6C10 4.9 10.9 4 12 4Z', title: 'Privacy', sub: 'Manage the data you share with us' },
    { icon: 'M12 2L20 5V11C20 16 16.5 20.3 12 22C7.5 20.3 4 16 4 11V5L12 2ZM10.8 14.4L8.7 12.3C8.3 11.9 7.7 11.9 7.3 12.3C6.9 12.7 6.9 13.3 7.3 13.7L10 16.4C10.4 16.8 11.1 16.8 11.5 16.4L16.7 11.2C17.1 10.8 17.1 10.2 16.7 9.8C16.3 9.4 15.7 9.4 15.3 9.8L10.8 14.4Z', title: 'Security', sub: 'Control your account security with 2-step verification and more' },
    { icon: 'M4 4H20C21.1 4 22 4.9 22 6V16C22 17.1 21.1 18 20 18H13L8 22V18H4C2.9 18 2 17.1 2 16V6C2 4.9 2.9 4 4 4Z', title: 'Communication', sub: 'Choose your preferred contact method' },
    { icon: 'M12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7ZM12 2C12.55 2 13 2.45 13 3V4C13 4.55 12.55 5 12 5C11.45 5 11 4.55 11 4V3C11 2.45 11.45 2 12 2ZM12 19C12.55 19 13 19.45 13 20V21C13 21.55 12.55 22 12 22C11.45 22 11 21.55 11 21V20C11 19.45 11.45 19 12 19ZM2 12C2 11.45 2.45 11 3 11H4C4.55 11 5 11.45 5 12C5 12.55 4.55 13 4 13H3C2.45 13 2 12.55 2 12ZM19 12C19 11.45 19.45 11 20 11H21C21.55 11 22 11.45 22 12C22 12.55 21.55 13 21 13H20C19.45 13 19 12.55 19 12ZM4.93 4.93C5.32 4.54 5.95 4.54 6.34 4.93L7.05 5.64C7.44 6.03 7.44 6.66 7.05 7.05C6.66 7.44 6.03 7.44 5.64 7.05L4.93 6.34C4.54 5.95 4.54 5.32 4.93 4.93ZM16.95 16.95C17.34 16.56 17.97 16.56 18.36 16.95L19.07 17.66C19.46 18.05 19.46 18.68 19.07 19.07C18.68 19.46 18.05 19.46 17.66 19.07L16.95 18.36C16.56 17.97 16.56 17.34 16.95 16.95ZM19.07 4.93C19.46 5.32 19.46 5.95 19.07 6.34L18.36 7.05C17.97 7.44 17.34 7.44 16.95 7.05C16.56 6.66 16.56 6.03 16.95 5.64L17.66 4.93C18.05 4.54 18.68 4.54 19.07 4.93ZM7.05 16.95C7.44 17.34 7.44 17.97 7.05 18.36L6.34 19.07C5.95 19.46 5.32 19.46 4.93 19.07C4.54 18.68 4.54 18.05 4.93 17.66L5.64 16.95C6.03 16.56 6.66 16.56 7.05 16.95Z', title: 'Appearance', sub: '' },
  ];

  /** Helper sequences for the transition-pattern tile mockups. */
  protected readonly listRows: readonly number[] = [0, 1, 2];
  protected readonly gridCells: readonly unknown[] = Array.from({ length: 9 });
  protected readonly principles: readonly Principle[] = [
    { term: 'Accessible', desc: 'Motion brings our products to life, but users are always in control and can choose to minimize it. We prioritize smooth, stable, and predictable experiences without harmful flashing or jarring shifts.' },
    { term: 'Purposeful', desc: "Motion is used with purpose to give feedback, signify change, simplify, draw attention, inform, orient, and encourage. Motion lets users know what has happened, what's going on, and what they can expect to happen." },
    { term: 'Consistent', desc: 'Patterns of movement and spatial consistency provide orientation, and inspire trust through predictability. Moments of expressive animation across products feel cohesive and adhere to the personality of the Uber brand. Bold, Direct, with Heart.' },
    { term: 'Contextual', desc: 'Motion is mindful of user goals, and carefully choreographed to provide focus, without intruding, distracting, or competing for attention.' },
  ];

  protected readonly transitionPatterns: readonly string[] = [
    'Context change',
    'Drill forward and back',
    'Slide forward and back',
    'Enter and exit transitions',
    'Continuity transitions',
  ];

  protected readonly choreography: readonly DoDont[] = [
    {
      title: 'Use continuity',
      desc: "When possible, use continuity to connect closely related views. Transitions that use persistent elements to show a relationship, can reduce cognitive load and help to keep users feeling oriented. They can see a change happen in real time, rather than having to assess what's happened.",
      do: 'Do use continuity, like container transformations, to show how views are directly related.',
      dont: "Don't default to abrupt cuts that rely on users to make sense of how views are related.",
    },
    {
      title: 'Keep space',
      desc: 'Elements should retain a comfortable amount of space around them and never collide or overlap with other elements while moving. Stagger position changes with fades to avoid overlapping, first fading away static elements before any moving elements encroach their space.',
      do: 'Do fade out elements to maintain a comfortable amount of space when other elements are moving.',
      dont: "Don't allow elements to overlap, collide or move in opposing directions.",
    },
    {
      title: 'Use clean fades',
      desc: 'Use clean fades instead of cross-fading elements whenever possible. Cross-fading (when an image appears over another image) can look noisy or muddy, particularly when text is involved. Instead, fade out outgoing elements completely, dipping to the background color before fading up incoming elements.\n\nWhen cross-fading is necessary, like a modal appearing, keep the duration of the fade short (100 ms) to minimize muddy frames.',
      do: 'Do fade out outgoing elements completely before fading in new ones.',
      dont: "Don't fade up incoming elements on top of elements that are fading out.",
    },
    {
      title: 'Move along the grid',
      desc: 'Avoid diagonal movements (often the default when using smart animate settings) and separate horizontal from vertical movements instead. You can create flow between staggered x and y movements through easing - the first movement using acceleration, and the second movement using deceleration.',
      do: 'Do separate x and y position and scale movements.',
      dont: "Don't use default tweening that results in diagonal movement.",
    },
    {
      title: 'Unify direction of movement',
      desc: "There should be one clear direction of movement at any time. Motion should aid focus and lead the eye, so it's best to avoid using vertical and horizontal movements at the same time.",
      do: 'Do simplify transitions with fades to allow for a single direction of movement to lead the eye.',
      dont: "Don't create focal ambiguity by using horizontal and vertical movements at the same time.",
    },
    {
      title: 'Transition every change',
      desc: 'Fluidity is achieved by transitioning through change. Screen transitions create fluidity while navigating, and smaller transitions create fluidity within views. Enter, exit, and transformation patterns should be leveraged to ensure that elements never appear, disappear or change position suddenly.',
      do: 'Do use animation to introduce, dismiss, and visually connect changes in state.',
      dont: "Don't create jumpy and jarring experiences by neglecting transitions.",
    },
  ];

  protected readonly enterExit: readonly AtomicPattern[] = [
    { name: 'Opacity', desc: 'Changing opacity (or fading in and out) is the simplest, most discrete, and most common way to reveal or hide elements.', enter: ['easing: Linear', 'duration: 200ms'], exit: ['easing: Linear', 'duration: 100ms'] },
    { name: 'Scale', desc: 'Using scale to enter and exit draws attention. Elements can scale along the y-axis, x-axis, or both.\n\nScale can be used alone or softened with opacity.\n\n(See: Scale and opacity)', enter: ['easing: Decelerate', 'duration: 500ms'], exit: ['easing: Accelerate', 'duration: 400ms'] },
    { name: 'Position', desc: "Using position is a common attention-grabbing way to reveal and hide elements. It's effective in communicating the origin (or resting place) of an element.\n\nA position entrance can be softened with opacity.\n\n(See: Position and opacity)", enter: ['easing: Decelerate', 'duration: 500ms'], exit: ['easing: Accelerate', 'duration: 400ms'] },
    { name: 'Mask', desc: 'Using masks to reveal and hide elements draws attention in a stylized way. They can be radial (pictured on the left) or linear.', enter: ['easing: Decelerate', 'duration: 500ms'], exit: ['easing: Accelerate', 'duration: 400ms'] },
    { name: 'Position and mask', desc: "Using a position change within a mask (or container) is a pattern commonly used to transition text. It's effective at drawing attention, so should be used sparingly to signify a change in status.", enter: ['easing: Accelerate/decelerate', 'duration: 500ms'], exit: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Scale and opacity', desc: 'Combining scale and opacity is a softer way of revealing and hiding elements than scale alone.', enter: ['Scale', 'easing: Decelerate', 'duration: 500ms', '', 'Opacity', 'delay: 0ms', 'easing: Linear', 'duration: 200ms'], exit: ['Scale', 'easing: Accelerate', 'duration: 400ms', '', 'Opacity', 'delay: 300ms', 'easing: Linear', 'duration: 100ms'] },
    { name: 'Obstruction', desc: "Obstruction uses a position change to reveal/hide elements under other elements. It's useful in showing a close relationship.", enter: ['easing: Accelerate/decelerate', 'duration: 500ms'], exit: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Position and opacity', desc: "This pattern calls more attention to an entering element than opacity alone, but is less harsh than position alone. It's a useful alternative to a position entrance if the resting destination is far from a screen's edge.\n\nFor exiting, use a fade out only, as extra attention shouldn't be given to exiting elements.", enter: ['Position', 'easing: Decelerate', 'duration: 500ms', '', 'Opacity', 'delay: 0ms', 'easing: Linear', 'duration: 200ms'], exit: ['Opacity', 'easing: Linear', 'duration: 100'] },
  ];

  protected readonly transformation: readonly AtomicPattern[] = [
    { name: 'Scale', desc: 'Elements like containers may scale along the x and/or y axis to accommodate more or less content or adjust to a new layout.', enter: [], spec: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Position', desc: "It's common for elements to reposition to accommodate changes in content.", enter: [], spec: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Corner radius', desc: 'Containers may also change their corner radius (commonly in synchronization with a change in scale.)', enter: [], spec: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Color', desc: 'Elements may change color to adapt or draw focus.', enter: [], spec: ['easing: Linear', 'duration: 200ms'] },
    { name: 'Drop shadow and scale', desc: 'This pattern can be used to show temporary elevation.\n\nBecause the shadow is directly related to the scale, both properties use the same duration and easing.', enter: [], spec: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Rotation', desc: 'Rotation is often used to show change in direction.', enter: [], spec: ['easing: Accelerate/decelerate', 'duration: 500ms'] },
    { name: 'Wipe', desc: 'This pattern uses masking to transition between states. It is commonly used to indicate progress.', enter: [], spec: ['easing: Decelerate', 'duration: 500ms'] },
    { name: 'Ripple pulse', desc: 'This pattern combines scale, opacity, and rhythm to draw attention to a notable status.\n\nThis pattern is also available as a Lottie file.', enter: [], spec: ['Scale', 'easing: Decelerate', 'duration: 1500ms', '', 'Opacity', 'easing: Linear', 'duration: 1000ms', '(The last 500ms of the scale are not visible.)', '', 'Delay: 1000ms'] },
  ];
}
