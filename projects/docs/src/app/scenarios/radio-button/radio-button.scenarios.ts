import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { RadioButton } from '@epogram/bdl/radio-button';

/**
 * Cenários do RadioButton — grupo de seleção única (radio).
 * O RadioButton é controlado: `checked` é input e o clique emite `checkedChange`.
 * O cenário guarda a opção escolhida e seleciona ao clicar (exatamente uma ativa);
 * a opção desabilitada não pode ser selecionada.
 */
@Component({
  selector: 'bdl-s-radio-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RadioButton],
  template: `<div style="display:flex;flex-direction:column;gap:8px;padding:16px;max-width:360px">
    <bdl-radio-button
      [checked]="selected() === 'opt1'"
      ariaLabel="Opção 1"
      (checkedChange)="select('opt1')"
      >Opção 1</bdl-radio-button
    >
    <bdl-radio-button
      [checked]="selected() === 'opt2'"
      ariaLabel="Opção 2"
      (checkedChange)="select('opt2')"
      >Opção 2</bdl-radio-button
    >
    <bdl-radio-button [checked]="selected() === 'opt3'" [disabled]="true" ariaLabel="Opção 3"
      >Opção 3 (desabilitada)</bdl-radio-button
    >
  </div>`,
})
export class RadioButtonScenario {
  readonly selected = signal<'opt1' | 'opt2' | 'opt3'>('opt1');

  select(value: 'opt1' | 'opt2' | 'opt3'): void {
    this.selected.set(value);
  }
}
