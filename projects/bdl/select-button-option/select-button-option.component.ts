import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  output,
} from '@angular/core';

/**
 * SelectButtonOption — opção de seleção (ícone + rótulo) usada em grupos.
 * Migração do @shared/components/select-button-option para o BDL: estilos via
 * --bdl-* (marca em --bdl-destaque). API preservada.
 * Seletor bdl-select-button-option; classe SelectButtonOption.
 */
@Component({
  selector: 'bdl-select-button-option',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './select-button-option.component.scss',
  template: `
    <button
      class="select-button-option"
      type="button"
      [class.select-button-option--selected]="selected()"
      [attr.aria-pressed]="selected()"
      [attr.aria-label]="ariaLabel() || null"
      (click)="clicked.emit()"
    >
      @if (icon()) {
        <span class="material-symbols-rounded select-button-option__icon" aria-hidden="true">{{ icon() }}</span>
      }
      <span class="select-button-option__label">{{ label() }}</span>
    </button>
  `,
})
export class SelectButtonOption {
  readonly selected = input.required<boolean>();
  readonly label = input.required<string>();
  readonly icon = input<string>('');
  readonly ariaLabel = input<string>('');

  readonly clicked = output<void>();
}
