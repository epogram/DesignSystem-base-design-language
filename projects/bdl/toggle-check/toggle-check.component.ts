import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  output,
} from '@angular/core';

/**
 * ToggleCheck — caixa de seleção circular de ícone (check/remove). Migração do
 * @shared/components/toggle-check para o BDL: estilos via --bdl-* (marca em
 * --bdl-destaque). API preservada. Seletor bdl-toggle-check; classe ToggleCheck.
 */
@Component({
  selector: 'bdl-toggle-check',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './toggle-check.component.scss',
  template: `
    <button
      class="toggle-check"
      type="button"
      role="checkbox"
      [attr.aria-checked]="checked()"
      [attr.aria-label]="ariaLabel()"
      [disabled]="disabled()"
      [class.toggle-check--on]="checked()"
      (click)="toggle()"
    >
      <span class="material-symbols-rounded" aria-hidden="true">
        {{ checked() ? 'check' : 'remove' }}
      </span>
    </button>
  `,
})
export class ToggleCheck {
  readonly checked = input.required<boolean>();
  readonly ariaLabel = input.required<string>();
  readonly disabled = input<boolean>(false);

  readonly checkedChange = output<boolean>();

  toggle(): void {
    if (this.disabled()) return;
    this.checkedChange.emit(!this.checked());
  }
}
