import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  output,
  booleanAttribute,
} from '@angular/core';

/**
 * RadioButton — opção de rádio (indicador + rótulo via projeção).
 * Migração do @shared/components/radio-button para o BDL: estilos via --bdl-*
 * (marca em --bdl-destaque). API preservada. Seletor bdl-radio-button; classe RadioButton.
 */
@Component({
  selector: 'bdl-radio-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'radio-button',
    '[class.radio-button--checked]': 'checked()',
    '[class.radio-button--disabled]': 'disabled()',
  },
  template: `
    <button
      type="button"
      class="radio-button__btn"
      [class.radio-button__btn--active]="checked()"
      [attr.aria-pressed]="checked()"
      [attr.aria-label]="ariaLabel()"
      [disabled]="disabled() || null"
      (click)="handleClick()"
    >
      <span
        class="radio-button__indicator"
        [class.radio-button__indicator--active]="checked()"
        aria-hidden="true"
      >
        <span class="material-symbols-rounded">
          {{ checked() ? 'radio_button_checked' : 'radio_button_unchecked' }}
        </span>
      </span>
      <ng-content />
    </button>
  `,
  styles: `
    bdl-radio-button {
      display: block;
    }

    bdl-radio-button .radio-button__btn {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      padding: 0.875rem 1rem;
      font-size: 0.9375rem;
      font-family: inherit;
      color: var(--bdl-content-primary);
      background: none;
      border: 1px solid var(--bdl-border-transparent);
      border-radius: 0.625rem;
      cursor: pointer;
      text-align: left;
      transition:
        background var(--bdl-timing-150) var(--bdl-ease-out),
        border-color var(--bdl-timing-150) var(--bdl-ease-out);

      &:hover:not([disabled]) {
        background: var(--bdl-overlay-hover);
      }

      &:focus-visible {
        outline: 2px solid var(--bdl-destaque);
        outline-offset: 2px;
      }

      &--active {
        border-color: var(--bdl-destaque);
        background: var(--bdl-destaque-bg-selected);
      }

      &[disabled] {
        opacity: var(--bdl-opacity-disabled);
        cursor: not-allowed;
      }
    }

    bdl-radio-button .radio-button__indicator {
      display: flex;
      align-items: center;
      flex-shrink: 0;
      color: var(--bdl-content-primary);
      opacity: 0.35;
      transition:
        color var(--bdl-timing-150) var(--bdl-ease-out),
        opacity var(--bdl-timing-150) var(--bdl-ease-out);

      .material-symbols-rounded {
        font-size: 1.25rem;
      }

      &--active {
        color: var(--bdl-destaque);
        opacity: 1;
      }
    }
  `,
})
export class RadioButton {
  checked = input(false, { transform: booleanAttribute });
  ariaLabel = input.required<string>();
  disabled = input(false, { transform: booleanAttribute });

  checkedChange = output<boolean>();

  handleClick(): void {
    if (!this.disabled()) {
      this.checkedChange.emit(!this.checked());
    }
  }
}
