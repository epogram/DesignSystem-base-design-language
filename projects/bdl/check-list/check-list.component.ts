import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  output,
} from '@angular/core';

/**
 * CheckList — item de lista selecionável (ícone + título + descrição + check).
 * Migração do @shared/components/check-list (AppCheckListComponent) para o BDL:
 * estilos via --bdl-* (marca em --bdl-destaque). API preservada.
 * Seletor bdl-check-list; classe CheckList.
 */
@Component({
  selector: 'bdl-check-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './check-list.component.scss',
  template: `
    <button
      class="check-list"
      type="button"
      [attr.aria-pressed]="selected()"
      [attr.aria-label]="ariaLabel() || null"
      [class.check-list--selected]="selected()"
      (click)="clicked.emit()"
    >
      @if (icon()) {
        <span class="material-symbols-rounded check-list__icon" aria-hidden="true">{{ icon() }}</span>
      }
      <div class="check-list__body">
        <strong class="check-list__label">{{ label() }}</strong>
        @if (description()) {
          <span class="check-list__description">{{ description() }}</span>
        }
      </div>
      @if (selected()) {
        <span class="material-symbols-rounded check-list__check" aria-hidden="true">check_circle</span>
      }
    </button>
  `,
})
export class CheckList {
  readonly selected = input.required<boolean>();
  readonly label = input.required<string>();
  readonly icon = input<string>('');
  readonly description = input<string>('');
  readonly ariaLabel = input<string>('');

  readonly clicked = output<void>();
}
