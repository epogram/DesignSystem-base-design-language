import { ConnectedPosition, OverlayModule } from '@angular/cdk/overlay';
import {
  ChangeDetectionStrategy,
  Component,
  Type,
  ViewEncapsulation,
  booleanAttribute,
  input,
  signal,
} from '@angular/core';

import { BdlTooltipPanel } from './tooltip-panel.component';
import { TooltipPlacement, toTooltipPositions } from './tooltip.positions';

export type { TooltipPlacement };

/**
 * Tooltip em forma de ENVELOPE: envolve o gatilho e escuta hover/foco nele.
 *
 * ```html
 * <bdl-tooltip content="Explica" placement="top"><button>?</button></bdl-tooltip>
 * ```
 *
 * Para aplicar num elemento sem envolvê-lo — o caso de uma diretiva que precisa
 * explicar o próprio host — use a forma diretiva `[bdlTooltip]`. As duas rendem
 * o mesmo `bdl-tooltip-panel` e usam o mesmo posicionamento.
 */
@Component({
  selector: 'bdl-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [OverlayModule, BdlTooltipPanel],
  styleUrl: './tooltip.component.scss',
  template: `
    <span
      cdkOverlayOrigin
      #origin="cdkOverlayOrigin"
      class="bdl-tooltip__trigger"
      [attr.aria-describedby]="open() ? tooltipId : null"
      (mouseenter)="open.set(true)"
      (mouseleave)="open.set(false)"
      (focus)="open.set(true)"
      (blur)="open.set(false)"
    >
      <ng-content />
    </span>

    <ng-template
      cdkConnectedOverlay
      [cdkConnectedOverlayOrigin]="origin"
      [cdkConnectedOverlayOpen]="open()"
      [cdkConnectedOverlayPositions]="positions"
      [cdkConnectedOverlayHasBackdrop]="false"
      cdkConnectedOverlayPanelClass="bdl-root"
    >
      <bdl-tooltip-panel
        [content]="content()"
        [contentComponent]="contentComponent()"
        [showArrow]="showArrow()"
        [tooltipId]="tooltipId"
      />
    </ng-template>
  `,
})
export class BdlTooltip {
  readonly content = input<string>('');
  readonly contentComponent = input<Type<unknown> | undefined>(undefined);
  readonly placement = input<TooltipPlacement>('auto');
  readonly showArrow = input(false, { transform: booleanAttribute });
  readonly popoverMargin = input(8);

  protected readonly open = signal(false);
  protected readonly tooltipId = `bdl-tooltip-${Math.random().toString(36).slice(2)}`;

  protected get positions(): ConnectedPosition[] {
    return toTooltipPositions(this.placement(), this.popoverMargin());
  }
}

// BdlStatefulTooltip is an alias — tooltip always manages its own open state
export { BdlTooltip as BdlStatefulTooltip };
