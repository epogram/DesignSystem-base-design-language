import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  output,
} from '@angular/core';

/**
 * SelectButton — botão de seleção (toggle pressionável) com projeção de conteúdo.
 * Migração do @shared/components/app-select-button para o BDL: estilos via --bdl-*
 * (marca em --bdl-destaque). API preservada. Seletor bdl-select-button; classe SelectButton.
 */
@Component({
  selector: 'bdl-select-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './select-button.component.scss',
  template: `
    <button
      class="select-button"
      type="button"
      [attr.aria-pressed]="selected()"
      [attr.aria-label]="ariaLabel() || null"
      [class.select-button--selected]="selected()"
      (click)="clicked.emit()"
    >
      <ng-content />
    </button>
  `,
})
export class SelectButton {
  readonly selected = input.required<boolean>();
  readonly ariaLabel = input<string>('');

  readonly clicked = output<void>();
}
