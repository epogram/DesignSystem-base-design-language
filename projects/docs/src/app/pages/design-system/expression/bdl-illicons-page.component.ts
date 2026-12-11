import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Small glyph placed on the car roof to distinguish each illicon variant. */
type BdlIlliconEmblem =
  | 'baby'
  | 'bike'
  | 'ski'
  | 'dollar'
  | 'hello'
  | 'hola'
  | 'clock'
  | 'leaf'
  | 'heart'
  | 'diamond'
  | 'person'
  | 'bag'
  | 'key';

interface BdlIllicon {
  readonly name: string;
  readonly sub?: string;
  readonly emblem?: BdlIlliconEmblem;
  /** Loading state renders a faint "ghost" car with no emblem. */
  readonly ghost?: boolean;
}

interface BdlHeroCar {
  readonly tone: 'light' | 'yellow' | 'dark';
  readonly bubble?: string;
  readonly wheelchair?: boolean;
}

@Component({
  selector: 'bdl-illicons-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-illicons-page.component.html',
  styleUrl: './bdl-illicons-page.component.scss',
})
export class BdlIlliconsPageComponent {
  /** Three featured illustrations shown in the hero strip. */
  protected readonly hero: readonly BdlHeroCar[] = [
    { tone: 'light', bubble: 'Hola' },
    { tone: 'yellow', wheelchair: true },
    { tone: 'dark' },
  ];

  /** Named assets in the Base illicon set, in source reading order (3-column grid). */
  protected readonly illicons: readonly BdlIllicon[] = [
    { name: 'Loading state', ghost: true },
    { name: 'UberX', sub: 'w- Extra views' },
    { name: 'UberX', sub: 'with Baby Seat', emblem: 'baby' },
    { name: 'UberX', sub: 'with Bike Rack', emblem: 'bike' },
    { name: 'UberX', sub: 'with Ski Rack', emblem: 'ski' },
    { name: 'UberX Promo', emblem: 'dollar' },
    { name: 'UberX English', emblem: 'hello' },
    { name: 'UberX Español', emblem: 'hola' },
    { name: 'UberX Saver', emblem: 'clock' },
    { name: 'UberX Green', emblem: 'leaf' },
    { name: 'UberX Heart', emblem: 'heart' },
    { name: 'UberX Diamond', emblem: 'diamond' },
    { name: 'UberX Hire', emblem: 'person' },
    { name: 'UberX Intercity', emblem: 'bag' },
    { name: 'UberX Angel', emblem: 'key' },
  ];
}
