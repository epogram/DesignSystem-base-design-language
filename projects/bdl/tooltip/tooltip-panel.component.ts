import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Type,
  ViewEncapsulation,
  booleanAttribute,
  input,
} from '@angular/core';

/**
 * Corpo do tooltip — a caixinha que aparece.
 *
 * Extraído do `bdl-tooltip` para que a forma COMPONENTE (envelope) e a forma
 * DIRETIVA (`[bdlTooltip]`) rendam exatamente a mesma coisa: mesma marcação,
 * mesmas classes, mesmo `role`, mesmo arquivo de estilo.
 *
 * Carregar o estilo pelo componente (e não pela diretiva) é proposital:
 * diretiva não tem `styleUrl`, então uma página que usasse só a diretiva
 * ficaria sem o CSS. Como o painel é sempre quem renderiza, o estilo vem junto.
 */
@Component({
  selector: 'bdl-tooltip-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NgComponentOutlet],
  styleUrl: './tooltip.component.scss',
  template: `
    <div
      class="bdl-tooltip__body"
      [class.bdl-tooltip__body--arrow]="showArrow()"
      [id]="tooltipId()"
      role="tooltip"
      data-baseweb="tooltip"
    >
      @if (contentComponent()) {
        <ng-container *ngComponentOutlet="contentComponent()!" />
      } @else {
        {{ content() }}
      }
    </div>
  `,
})
export class BdlTooltipPanel {
  readonly content = input<string>('');
  readonly contentComponent = input<Type<unknown> | undefined>(undefined);
  readonly showArrow = input(false, { transform: booleanAttribute });
  readonly tooltipId = input<string>('');
}
