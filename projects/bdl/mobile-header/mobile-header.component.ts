import {
  ChangeDetectionStrategy,
  Component,
  Type,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { NgComponentOutlet } from '@angular/common';

export type MobileHeaderType = 'fixed' | 'floating';

export interface MobileHeaderButton {
  /** Icon component (Type<unknown>) or null for text-only */
  renderIcon?: Type<unknown>;
  onClick?: () => void;
  label?: string;
}

@Component({
  selector: 'bdl-mobile-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NgComponentOutlet],
  styleUrl: './mobile-header.component.scss',
  template: `
    <div
      class="bdl-mh"
      [class.bdl-mh--fixed]="type() === 'fixed'"
      [class.bdl-mh--floating]="type() === 'floating'"
      [class.bdl-mh--expanded]="expanded()"
      data-baseweb="mobile-header"
    >
      <!-- Nav button (col 1) -->
      <div
        class="bdl-mh__nav"
        [class.bdl-mh__nav--text]="navButton() && !navButton()!.renderIcon && type() === 'fixed'"
        [class.bdl-mh__nav--padded]="type() === 'floating' || (navButton() && !!navButton()!.renderIcon)"
      >
        @if (navButton(); as nb) {
          <button
            class="bdl-button bdl-button--tertiary bdl-button--shape-pill bdl-mh__btn"
            [class.bdl-mh__btn--icon]="!!nb.renderIcon"
            [class.bdl-mh__btn--floating]="type() === 'floating'"
            [attr.aria-label]="nb.label"
            (click)="nb.onClick && nb.onClick()"
          >
            @if (nb.renderIcon) {
              <ng-container *ngComponentOutlet="nb.renderIcon; inputs: {size: '32'}" />
            } @else {
              {{ nb.label }}
            }
          </button>
        }
      </div>

      <!-- Title (col 2, fixed only) -->
      @if (type() === 'fixed') {
        <div
          class="bdl-mh__title"
          [class.bdl-mh__title--expanded]="expanded()"
        >{{ title() }}</div>
      }

      <!-- Action buttons (col 3) -->
      @if (actionButtons().length > 0) {
        <div class="bdl-mh__actions">
          @for (btn of actionButtons().slice(0, 2); track $index) {
            <button
              class="bdl-button bdl-button--tertiary bdl-button--shape-pill bdl-mh__btn"
              [class.bdl-mh__btn--icon]="!!btn.renderIcon"
              [class.bdl-mh__btn--floating]="type() === 'floating'"
              [attr.aria-label]="btn.label"
              (click)="btn.onClick && btn.onClick()"
            >
              @if (btn.renderIcon) {
                <ng-container *ngComponentOutlet="btn.renderIcon; inputs: {size: '32'}" />
              } @else {
                {{ btn.label }}
              }
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class BdlMobileHeader {
  readonly type = input<MobileHeaderType>('fixed');
  readonly title = input('');
  readonly expanded = input(false, { transform: booleanAttribute });
  readonly navButton = input<MobileHeaderButton | null>(null);
  readonly actionButtons = input<MobileHeaderButton[]>([]);
}
