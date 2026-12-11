import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlBadge, BdlNotificationCircle, BdlHintDot } from '@epogram/bdl/badge';
import { Button } from '@epogram/bdl/button';
import { BdlCheck, BdlUpload, BdlAlert } from '@epogram/bdl/icon';
import { BdlTag } from '@epogram/bdl/tag';

/** Scenarios portadas de `src/badge/__tests__/*.scenario.tsx`. */
const LAYOUT = 'display:flex;justify-content:space-between;margin-bottom:50px';
const BOX =
  'background:var(--bdl-primary-a);color:white;display:flex;justify-content:center;align-items:center;flex-direction:column;border-top-left-radius:var(--bdl-surface-border-radius);border-top-right-radius:var(--bdl-surface-border-radius)';
const BOX_BADGE = `${BOX};height:140px;width:220px`;
const BOX_NC = `${BOX};height:100px;width:150px`;

// badge.scenario.tsx — todas as placements (corner/edge) + offsets.
@Component({
  selector: 'bdl-s-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBadge],
  template: `<div>
    <div style="${LAYOUT}">
      <bdl-badge placement="topLeft" content="Badge"><div style="${BOX_BADGE}">topLeft</div></bdl-badge>
      <bdl-badge placement="topRight" content="Badge"><div style="${BOX_BADGE}">topRight</div></bdl-badge>
      <bdl-badge placement="bottomRight" content="Badge"><div style="${BOX_BADGE}">bottomRight</div></bdl-badge>
      <bdl-badge placement="bottomLeft" content="Badge"><div style="${BOX_BADGE}">bottomLeft</div></bdl-badge>
    </div>
    <div style="${LAYOUT}">
      <bdl-badge placement="topLeftEdge" content="Badge"><div style="${BOX_BADGE}">topLeftEdge</div></bdl-badge>
      <bdl-badge placement="topEdge" content="Badge"><div style="${BOX_BADGE}">topEdge</div></bdl-badge>
      <bdl-badge placement="topRightEdge" content="Badge"><div style="${BOX_BADGE}">topRightEdge</div></bdl-badge>
    </div>
    <div style="${LAYOUT}">
      <bdl-badge placement="bottomRightEdge" content="Badge"><div style="${BOX_BADGE}">bottomRightEdge</div></bdl-badge>
      <bdl-badge placement="bottomEdge" content="Badge"><div style="${BOX_BADGE}">bottomEdge</div></bdl-badge>
      <bdl-badge placement="bottomLeftEdge" content="Badge"><div style="${BOX_BADGE}">bottomLeftEdge</div></bdl-badge>
    </div>
    <div style="${LAYOUT}">
      <bdl-badge placement="leftTopEdge" content="Badge"><div style="${BOX_BADGE}">leftTopEdge</div></bdl-badge>
      <bdl-badge placement="rightTopEdge" content="Badge"><div style="${BOX_BADGE}">rightTopEdge</div></bdl-badge>
      <bdl-badge placement="rightBottomEdge" content="Badge"><div style="${BOX_BADGE}">rightBottomEdge</div></bdl-badge>
      <bdl-badge placement="leftBottomEdge" content="Badge"><div style="${BOX_BADGE}">leftBottomEdge</div></bdl-badge>
    </div>
    <div style="${LAYOUT}">
      <bdl-badge placement="topLeft" content="Badge" horizontalOffset="0" verticalOffset="0">
        <div style="${BOX_BADGE}"><div>topLeft</div><div>Offsets: 0, 0</div></div>
      </bdl-badge>
      <bdl-badge placement="topRight" content="Badge" horizontalOffset="0" verticalOffset="-10px">
        <div style="${BOX_BADGE}"><div>topRight</div><div>Offsets: 0, -10px</div></div>
      </bdl-badge>
      <bdl-badge placement="bottomLeft" content="Badge" horizontalOffset="10%" verticalOffset="10%">
        <div style="${BOX_BADGE}"><div>bottomLeft</div><div>Offsets: 10%, 10%</div></div>
      </bdl-badge>
      <bdl-badge placement="bottomRight" content="Badge" verticalOffset="30px">
        <div style="${BOX_BADGE}"><div>bottomRight</div><div>Offsets: default, 30px</div></div>
      </bdl-badge>
    </div>
  </div>`,
})
export class BadgeScenario {}

// inline-badge.scenario.tsx — chips inline (rect/secondary/pill) + NotificationCircle.
@Component({
  selector: 'bdl-s-inline-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBadge, BdlNotificationCircle, BdlCheck],
  template: `<div>
    <div style="${LAYOUT}">
      <bdl-badge content="Rect" />
      <bdl-badge content="Rect" color="primary" />
      <bdl-badge content="Rect" color="positive" />
      <bdl-badge content="Rect" color="negative" />
      <bdl-badge content="Rect" color="warning" />
    </div>
    <div style="${LAYOUT}">
      <bdl-badge content="Rect" hierarchy="secondary" />
      <bdl-badge content="Rect" hierarchy="secondary" color="primary" />
      <bdl-badge content="Rect" hierarchy="secondary" color="positive" />
      <bdl-badge content="Rect" hierarchy="secondary" color="negative" />
      <bdl-badge content="Rect" hierarchy="secondary" color="warning" />
    </div>
    <div style="${LAYOUT}">
      <bdl-badge content="Pill" shape="pill" />
      <bdl-badge content="Pill" shape="pill" color="primary" />
      <bdl-badge content="Pill" shape="pill" color="positive" />
      <bdl-badge content="Pill" shape="pill" color="negative" />
      <bdl-badge content="Pill" shape="pill" color="warning" />
    </div>
    <div style="${LAYOUT}">
      <bdl-notification-circle [content]="5" />
      <bdl-notification-circle [content]="8" color="primary" />
      <bdl-notification-circle [content]="24" color="positive" />
      <bdl-notification-circle [content]="5" color="negative" />
      <bdl-notification-circle [content]="34" color="warning" />
    </div>
    <div style="${LAYOUT}">
      <bdl-notification-circle><bdl-check badgeContent [size]="16" /></bdl-notification-circle>
      <bdl-notification-circle color="primary"><bdl-check badgeContent [size]="16" /></bdl-notification-circle>
      <bdl-notification-circle color="positive"><bdl-check badgeContent [size]="16" /></bdl-notification-circle>
      <bdl-notification-circle color="negative"><bdl-check badgeContent [size]="16" /></bdl-notification-circle>
      <bdl-notification-circle color="warning"><bdl-check badgeContent [size]="16" /></bdl-notification-circle>
    </div>
  </div>`,
})
export class InlineBadgeScenario {}

// notification-circle.scenario.tsx — círculos anexados em Box e em Tag.
@Component({
  selector: 'bdl-s-notification-circle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlNotificationCircle, BdlCheck, BdlTag],
  template: `<div>
    <div style="${LAYOUT}">
      <bdl-notification-circle placement="topLeft">
        <bdl-check badgeContent [size]="16" /><div style="${BOX_NC}">Top Left</div>
      </bdl-notification-circle>
      <bdl-notification-circle placement="topRight">
        <bdl-check badgeContent [size]="16" /><div style="${BOX_NC}">Top Right</div>
      </bdl-notification-circle>
      <bdl-notification-circle placement="topLeft" [content]="7" horizontalOffset="0px" verticalOffset="0px">
        <bdl-tag size="large" [closeable]="false">Ipsum Lorem</bdl-tag>
      </bdl-notification-circle>
      <bdl-notification-circle placement="topRight" [content]="19" horizontalOffset="0px" verticalOffset="0px">
        <bdl-tag size="large" [closeable]="false">Ipsum Lorem</bdl-tag>
      </bdl-notification-circle>
    </div>
  </div>`,
})
export class NotificationCircleScenario {}

// hint-dot.scenario.tsx — dots em Tags (offsets/sizes), texto, ícones e botão.
@Component({
  selector: 'bdl-s-hint-dot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlHintDot, BdlTag, BdlUpload, BdlAlert, Button],
  template: `<div>
    <div style="${LAYOUT}">
      @for (c of colors; track c) {
        <bdl-hint-dot [color]="c"><bdl-tag [closeable]="false" size="medium">Default</bdl-tag></bdl-hint-dot>
      }
    </div>
    <div style="${LAYOUT}">
      @for (c of colors; track c) {
        <bdl-hint-dot [color]="c" horizontalOffset="2px" verticalOffset="2px">
          <bdl-tag [closeable]="false" size="medium">2px, 2px</bdl-tag>
        </bdl-hint-dot>
      }
    </div>
    <div style="${LAYOUT}">
      @for (c of colors; track c) {
        <bdl-hint-dot [color]="c" horizontalOffset="3px" verticalOffset="3px">
          <bdl-tag [closeable]="false" size="large">3px, 3px</bdl-tag>
        </bdl-hint-dot>
      }
    </div>
    <div style="${LAYOUT}">
      @for (c of colors; track c) {
        <bdl-hint-dot [color]="c" horizontalOffset="1px" verticalOffset="1px">
          <bdl-tag [closeable]="false" size="small">1px, 1px</bdl-tag>
        </bdl-hint-dot>
      }
    </div>
    <div style="${LAYOUT}">
      <bdl-hint-dot stringAnchor>This is some text</bdl-hint-dot>
    </div>
    <div style="${LAYOUT}">
      <bdl-hint-dot><bdl-upload [size]="64" /></bdl-hint-dot>
      <bdl-hint-dot><bdl-upload [size]="32" /></bdl-hint-dot>
      <bdl-hint-dot><bdl-alert [size]="64" /></bdl-hint-dot>
      <bdl-hint-dot><bdl-alert [size]="32" /></bdl-hint-dot>
    </div>
    <div style="${LAYOUT}">
      <bdl-hint-dot><bdl-button>Button</bdl-button></bdl-hint-dot>
    </div>
  </div>`,
})
export class HintDotScenario {
  protected readonly colors = ['negative', 'positive', 'accent', 'warning', 'primary'] as const;
}
