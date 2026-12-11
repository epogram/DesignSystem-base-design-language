import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { SelectButton } from '@epogram/bdl/select-button';

/**
 * Cenários do SelectButton — filtro de seleção única (chips de período).
 * O SelectButton é controlado: `selected` é input e o clique emite `clicked`.
 * O cenário guarda o período escolhido e seleciona ao clicar (exatamente um ativo).
 */
@Component({
  selector: 'bdl-s-select-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SelectButton],
  template: `<div style="display:flex;gap:8px;padding:16px;flex-wrap:wrap">
    <bdl-select-button [selected]="period() === 'hoje'" (clicked)="period.set('hoje')"
      >Hoje</bdl-select-button
    >
    <bdl-select-button [selected]="period() === 'semana'" (clicked)="period.set('semana')"
      >Semana</bdl-select-button
    >
    <bdl-select-button [selected]="period() === 'mes'" (clicked)="period.set('mes')"
      >Mês</bdl-select-button
    >
  </div>`,
})
export class SelectButtonScenario {
  readonly period = signal<'hoje' | 'semana' | 'mes'>('semana');
}
