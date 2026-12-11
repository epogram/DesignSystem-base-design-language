import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { Button } from '@epogram/bdl/button';

export type BannerHierarchy = 'low' | 'high';
export type BannerKind = 'info' | 'negative' | 'positive' | 'warning';
export type BannerActionPosition = 'trailing' | 'below';
export type BannerArtworkType = 'icon' | 'badge';

export interface BannerAction {
  label?: string;
  icon?: boolean;
  position?: BannerActionPosition;
  onClick: () => void;
}

export interface BannerArtwork {
  type?: BannerArtworkType;
}

interface BannerColorSet {
  bg: string;
  color: string;
  actionBg: string;
  actionColor: string;
}

// actionBg é um hex FIXO (igual nos 2 temas). Por isso a cor do texto do botão precisa
// ser FIXA também — content-primary inverteria e sumiria no dark. Em LIGHT os valores
// abaixo resolvem para o mesmo que antes (#000 onerava preto / on-color = branco), então
// o tema light fica idêntico; só o dark deixa de ficar com texto claro sobre fundo claro.
const LOW_COLORS: Record<BannerKind, BannerColorSet> = {
  info:     { bg: 'var(--bdl-background-accent-light)',   color: 'var(--bdl-content-primary)', actionBg: '#dee9fe', actionColor: 'var(--bdl-content-on-color-inverse)' },
  negative: { bg: 'var(--bdl-background-negative-light)', color: 'var(--bdl-content-primary)', actionBg: '#ffe1de', actionColor: 'var(--bdl-content-on-color-inverse)' },
  positive: { bg: 'var(--bdl-background-positive-light)', color: 'var(--bdl-content-primary)', actionBg: '#d3efda', actionColor: 'var(--bdl-content-on-color-inverse)' },
  warning:  { bg: 'var(--bdl-background-warning-light)',  color: 'var(--bdl-content-primary)', actionBg: '#fbe5b6', actionColor: 'var(--bdl-content-on-color-inverse)' },
};

const HIGH_COLORS: Record<BannerKind, BannerColorSet> = {
  info:     { bg: 'var(--bdl-background-accent)',    color: 'var(--bdl-content-on-color)',  actionBg: '#175bcc', actionColor: 'var(--bdl-content-on-color)' },
  negative: { bg: 'var(--bdl-background-negative)',  color: 'var(--bdl-content-on-color)',  actionBg: '#bb032a', actionColor: 'var(--bdl-content-on-color)' },
  positive: { bg: 'var(--bdl-background-positive)',  color: 'var(--bdl-content-on-color)',  actionBg: '#166c3b', actionColor: 'var(--bdl-content-on-color)' },
  warning:  { bg: 'var(--bdl-background-warning)',   color: 'var(--bdl-content-primary)',   actionBg: '#ffd688', actionColor: 'var(--bdl-content-on-color-inverse)' },
};

@Component({
  selector: 'bdl-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  styleUrl: './banner.component.scss',
  template: `
    <div
      class="bdl-banner"
      [class.bdl-banner--nested]="nested()"
      data-baseweb="banner"
      role="complementary"
      [attr.aria-label]="ariaLabel()"
      [style.background-color]="colors().bg"
      [style.color]="colors().color"
    >
      <!-- Leading: artwork icon -->
      <div class="bdl-banner__leading" [class.bdl-banner__leading--artwork]="artwork()">
        <ng-content select="[bdlBannerArtwork]" />
      </div>

      <!-- Message content (title + body) -->
      <div
        class="bdl-banner__message-content"
        [class.bdl-banner__message-content--trailing]="isTrailing()"
      >
        @if (title()) {
          <div class="bdl-banner__title">{{ title() }}</div>
        }
        <div class="bdl-banner__message"><ng-content /></div>
      </div>

      <!-- Trailing content: icon-button or text-button -->
      <div class="bdl-banner__trailing">
        @if (action() && isTrailing()) {
          @if (action()!.icon) {
            <button
              class="bdl-banner__trailing-icon-btn"
              [class.bdl-banner__trailing-icon-btn--nested]="nested()"
              [attr.aria-label]="action()!.label"
              (click)="action()!.onClick()"
            >
              <ng-content select="[bdlBannerActionIcon]" />
            </button>
          } @else if (action()!.label) {
            <div class="bdl-banner__trailing-btn-wrap">
              <bdl-button
                size="compact"
                shape="pill"
                [colors]="{ backgroundColor: colors().actionBg, color: colors().actionColor }"
                (buttonClick)="action()!.onClick()"
              >{{ action()!.label }}</bdl-button>
            </div>
          }
        }
      </div>

      <!-- Below content: text-button rendered below message -->
      <div class="bdl-banner__below" [class.bdl-banner__below--active]="isBelow()">
        @if (action() && isBelow() && action()!.label) {
          <bdl-button
            size="compact"
            shape="pill"
            [colors]="{ backgroundColor: colors().actionBg, color: colors().actionColor }"
            (buttonClick)="action()!.onClick()"
          >{{ action()!.label }}</bdl-button>
        }
      </div>
    </div>
  `,
})
export class BdlBanner {
  readonly hierarchy = input<BannerHierarchy>('low');
  readonly kind = input<BannerKind>('info');
  readonly nested = input(false, { transform: booleanAttribute });
  readonly title = input<string>('');
  readonly artwork = input<BannerArtwork | null>(null);
  readonly action = input<BannerAction | null>(null);
  readonly ariaLabel = input('this is an announcement banner');

  readonly actionDismiss = output<void>();

  readonly colors = computed<BannerColorSet>(() => {
    const map = this.hierarchy() === 'high' ? HIGH_COLORS : LOW_COLORS;
    return map[this.kind()] ?? map['info'];
  });

  readonly isBelow = computed(() => this.action()?.position === 'below');
  readonly isTrailing = computed(() => !this.isBelow());

  readonly artworkSize = computed(() =>
    this.artwork()?.type === 'badge' ? '40' : '32',
  );
}
