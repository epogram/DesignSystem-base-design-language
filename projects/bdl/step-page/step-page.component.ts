import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  input,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

export interface StepDef {
  key: string;
  index: number;
  label: string;
}

/**
 * StepPage — stepper horizontal (etapas done/active) + projeção de conteúdo.
 * Migração do @shared/components/step-page para o BDL: estilos via --bdl-*
 * (accent em --bdl-destaque). API preservada. Seletor bdl-step-page; classe StepPage.
 */
@Component({
  selector: 'bdl-step-page',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'step-page' },
  template: `
    <nav class="step-page__stepper" [attr.aria-label]="'bdl.stepPage.steps' | translate">
      @for (s of steps(); track s.key) {
        <div
          class="step-page__step"
          [class.step-page__step--active]="!completed() && activeStep() === s.key"
          [class.step-page__step--done]="isStepDone(s.key)"
          [attr.aria-current]="!completed() && activeStep() === s.key ? 'step' : null"
        >
          <span class="step-page__step-dot" aria-hidden="true">
            @if (isStepDone(s.key)) {
              <span class="material-symbols-rounded">check</span>
            } @else {
              {{ s.index }}
            }
          </span>
          <span class="step-page__step-label">{{ s.label }}</span>
        </div>
      }
    </nav>

    <ng-content />
  `,
  styles: `
    bdl-step-page {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    bdl-step-page .step-page__stepper {
      display: flex;
      align-items: flex-start;
      justify-content: center;
      gap: 0;
    }

    bdl-step-page .step-page__step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.375rem;
      flex: 1;
      position: relative;

      &:not(:last-child)::after {
        content: '';
        position: absolute;
        top: 1rem;
        left: calc(50% + 1rem);
        right: calc(-50% + 1rem);
        height: 2px;
        background: var(--bdl-border-transparent);
        transition: background var(--bdl-timing-200) var(--bdl-ease-out);
      }

      &--done:not(:last-child)::after {
        background: var(--bdl-destaque);
      }
    }

    bdl-step-page .step-page__step-dot {
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: 2px solid var(--bdl-border-transparent);
      background: var(--bdl-background-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8125rem;
      font-weight: 700;
      color: var(--bdl-content-primary);
      opacity: 0.4;
      transition:
        border-color var(--bdl-timing-200) var(--bdl-ease-out),
        background var(--bdl-timing-200) var(--bdl-ease-out),
        color var(--bdl-timing-200) var(--bdl-ease-out),
        opacity var(--bdl-timing-200) var(--bdl-ease-out);
      z-index: 1;

      .material-symbols-rounded {
        font-size: 1rem;
      }
    }

    // Estados do dot — seletores diretos. Aninhar \`.step-page__step--x &\` sob
    // \`bdl-step-page .step-page__step-dot\` duplicaria \`bdl-step-page\` num seletor
    // impossível e as cores de progresso (active/done) nunca aplicavam.
    bdl-step-page .step-page__step--active .step-page__step-dot {
      border-color: var(--bdl-destaque);
      color: var(--bdl-destaque);
      opacity: 1;
    }

    bdl-step-page .step-page__step--done .step-page__step-dot {
      border-color: var(--bdl-destaque);
      background: var(--bdl-destaque);
      color: var(--bdl-destaque-text);
      opacity: 1;
    }

    bdl-step-page .step-page__step-label {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--bdl-content-primary);
      opacity: 0.4;
      text-align: center;
    }

    bdl-step-page .step-page__step--active .step-page__step-label,
    bdl-step-page .step-page__step--done .step-page__step-label {
      opacity: 1;
    }
  `,
})
export class StepPage {
  steps = input.required<StepDef[]>();
  activeStep = input.required<string>();
  /** Quando true, marca TODAS as etapas como concluídas (check), inclusive a ativa. */
  completed = input(false);

  private readonly stepOrder = computed(() => this.steps().map((s) => s.key));

  isStepDone(key: string): boolean {
    if (this.completed()) return true;
    const order = this.stepOrder();
    return order.indexOf(key) < order.indexOf(this.activeStep());
  }
}
