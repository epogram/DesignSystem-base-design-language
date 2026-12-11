import { ConnectedPosition } from '@angular/cdk/overlay';

export type TooltipPlacement =
  | 'auto'
  | 'top'
  | 'topLeft'
  | 'topRight'
  | 'bottom'
  | 'bottomLeft'
  | 'bottomRight'
  | 'left'
  | 'right';

/**
 * Posições do CDK para um `placement`, com os fallbacks na ordem certa.
 *
 * Compartilhado entre a forma componente (`bdl-tooltip`) e a forma diretiva
 * (`[bdlTooltip]`) — as duas precisam posicionar igual, e duas cópias
 * divergiriam no primeiro ajuste.
 */
export function toTooltipPositions(
  placement: TooltipPlacement,
  margin: number,
): ConnectedPosition[] {
  const m = margin;
  const P: Record<string, ConnectedPosition> = {
    bottom: { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: m },
    bottomLeft: { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: m },
    bottomRight: { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: m },
    top: { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -m },
    topLeft: { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -m },
    topRight: { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -m },
    left: { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -m },
    right: { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: m },
  };
  if (placement === 'auto') return [P['bottom'], P['top'], P['right'], P['left']];
  return [P[placement] ?? P['bottom'], P['bottom'], P['top']];
}
