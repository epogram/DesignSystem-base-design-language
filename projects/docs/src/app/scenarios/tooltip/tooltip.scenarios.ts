import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import {
  BdlTooltip,
  BdlStatefulTooltip,
  TooltipPlacement,
  BdlTooltipDirective,
} from '@epogram/bdl/tooltip';

// tooltip--tooltip
@Component({
  selector: 'bdl-tooltip-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlTooltip],
  template: `
    <div style="padding:32px">
      <bdl-tooltip content="Tooltips display short messages.">
        <span>such as this</span>
      </bdl-tooltip>
    </div>
  `,
})
export class TooltipScenario {}

// tooltip--tooltip-complex
@Component({
  selector: 'bdl-tooltip-complex-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlTooltip],
  template: `
    <div style="padding:32px">
      This&nbsp;
      <bdl-tooltip
        content="feat: super cool feature #123"
        [showArrow]="true"
      >
        <span style="border-bottom:1px dotted currentColor;color:var(--bdl-colors-primary500,var(--bdl-colors-contentAccent));cursor:pointer">
          commit
        </span>
      </bdl-tooltip>
      &nbsp;introduced a new feature.
    </div>
  `,
})
export class TooltipComplexScenario {}

// tooltip--tooltip-interactive-element
@Component({
  selector: 'bdl-tooltip-interactive-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlTooltip, Button],
  template: `
    <div style="padding:32px;display:flex;gap:8px">
      <bdl-tooltip content="Tooltips display short messages.">
        <bdl-button>Button</bdl-button>
      </bdl-tooltip>
      <bdl-tooltip content="Tooltips display short messages.">
        <bdl-button>Button</bdl-button>
      </bdl-tooltip>
    </div>
  `,
})
export class TooltipInteractiveElementScenario {}

// tooltip--tooltip-arrow-margin
@Component({
  selector: 'bdl-tooltip-arrow-margin-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlStatefulTooltip],
  template: `
    <div style="padding:32px">
      <bdl-tooltip
        content="Tooltips display short messages."
        [showArrow]="true"
        [popoverMargin]="20"
      >
        <span>such as this</span>
      </bdl-tooltip>
    </div>
  `,
})
export class TooltipArrowMarginScenario {}

// tooltip--tooltip-directive
@Component({
  selector: 'bdl-tooltip-directive-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlTooltipDirective, Button],
  template: `
    <div style="padding:32px;display:flex;flex-direction:column;gap:16px;max-width:520px">
      <p style="margin:0;font-size:14px;line-height:1.6">
        Forma <strong>diretiva</strong>: aplica no próprio elemento, sem envolvê-lo. Mesma
        aparência e mesmo posicionamento do <code>bdl-tooltip</code> — as duas rendem o
        <code>bdl-tooltip-panel</code>.
      </p>

      <div style="display:flex;gap:8px;align-items:center">
        <bdl-button [bdlTooltip]="'Aplicado direto no botão'">Passe o cursor</bdl-button>
        <span
          [bdlTooltip]="'Funciona em qualquer elemento'"
          bdlTooltipPlacement="right"
          style="border-bottom:1px dotted currentColor;cursor:help"
          >ou aqui</span
        >
      </div>
    </div>
  `,
})
export class TooltipDirectiveScenario {}

// tooltip--tooltip-directive-placement
@Component({
  selector: 'bdl-tooltip-directive-placement-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlTooltipDirective, Button],
  template: `
    <div style="padding:64px;display:flex;gap:12px;flex-wrap:wrap">
      @for (p of placements; track p) {
        <bdl-button
          kind="secondary"
          [bdlTooltip]="'placement: ' + p"
          [bdlTooltipPlacement]="p"
          [bdlTooltipShowArrow]="true"
        >
          {{ p }}
        </bdl-button>
      }
    </div>
  `,
})
export class TooltipDirectivePlacementScenario {
  protected readonly placements: TooltipPlacement[] = [
    'top',
    'bottom',
    'left',
    'right',
    'topLeft',
    'bottomRight',
    'auto',
  ];
}
