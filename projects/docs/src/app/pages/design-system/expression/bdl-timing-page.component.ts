import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Easing {
  readonly name: string;
  readonly curve: string;
  readonly duration: string;
  readonly uses: string;
  readonly desc: string;
  /** SVG path (viewBox 0 0 320 240) illustrating the curve. */
  readonly path: string;
}

@Component({
  selector: 'bdl-timing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-timing-page.component.html',
  styleUrl: './bdl-timing-page.component.scss',
})
export class BdlTimingPageComponent {
  protected readonly easings: readonly Easing[] = [
    {
      name: 'Accelerate/decelerate',
      curve: 'Quintic EaseInOut: cubic-bezier(0.83, 0, 0.17, 1)',
      duration: '500 ms',
      uses: 'Moving, pushing',
      desc: "The most common easing, and a good default when in doubt. Motion begins and ends very gradually with a high-velocity change in the middle. This curve is appropriate to use on elements that begin and end in view, like an object that's changing in size or position. It's also appropriate for elements that are exiting or entering view if they are moving in sync with (or pushing) other elements that begin or end in view.",
      path: 'M12 224 C 150 224 168 18 308 18',
    },
    {
      name: 'Decelerate',
      curve: 'Quintic EaseOut: cubic-bezier(0.22, 1, 0.36, 1)',
      duration: '500 ms',
      uses: 'Entering, snapping',
      desc: "Motion starts at full speed, and comes to a very gradual, smooth stop. This curve is typically used for elements that begin completely out of view and enter into view (for example, a button dock sliding into view.) It's also appropriate for elements that are snapping to a position after being released from a drag interaction.",
      path: 'M12 224 C 70 44 170 18 308 18',
    },
    {
      name: 'Accelerate',
      curve: 'Quintic EaseIn: cubic-bezier(0.64, 0, 0.78, 0)',
      duration: '400 ms',
      uses: 'Passive exiting',
      desc: 'Motion starts very gradually, and ends at full speed. A very slow start means the motion can feel laggy if the user is expecting feedback. Therefore, this curve is typically only used for elements that start in view, and passively exit the screen without direct user interaction (for example, a snackbar that exits after timing out.)',
      path: 'M12 224 C 150 222 238 198 308 18',
    },
    {
      name: 'Responsive accelerate',
      curve: 'Quadratic EaseIn: cubic-bezier(0.11, 0, 0.5, 0)',
      duration: '200 ms',
      uses: 'Dismissing',
      desc: 'A far less exaggerated curve than the Quintic EaseIn. Speed is more evenly distributed in this acceleration curve, making it feel more responsive, but also slower. Therefore, it needs to be paired with a much shorter duration. It should be used for elements that start in view, and exit from view after being directly dismissed by the user (for example, a snackbar exiting after being dismissed.)',
      path: 'M12 224 C 110 206 210 124 308 18',
    },
    {
      name: 'Linear (no easing)',
      curve: 'Quintic EaseOut: cubic-bezier(0, 0, 1, 1)',
      duration: '200 ms',
      uses: 'Changing opacity or color',
      desc: "Linear motion is used to animate non-translating properties at a constant speed, such as opacity or color. The lack of acceleration and deceleration means that the true duration of the change is perceivable. Linear settings aren't appropriate for movement because the absence of easing looks robotic and unnatural.",
      path: 'M12 224 L 308 18',
    },
  ];
}
