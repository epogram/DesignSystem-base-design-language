import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  input,
} from '@angular/core';

/**
 * SpinnerSteps — indicador circular de progresso (etapa atual / total).
 * Migração do @shared/components/spinner-steps para o BDL: estilos via --bdl-*
 * (preenchimento em --bdl-destaque). API preservada.
 * Seletor bdl-spinner-steps; classe SpinnerSteps.
 */
@Component({
  selector: 'bdl-spinner-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './spinner-steps.component.html',
  styleUrl: './spinner-steps.component.scss',
})
export class SpinnerSteps {
  readonly currentStep = input(0);
  readonly totalSteps = input(0);

  readonly progressPercentage = computed(() => {
    if (this.totalSteps() === 0) return 0;
    return (this.currentStep() / this.totalSteps()) * 100;
  });

  readonly label = computed(() => `${this.currentStep()}/${this.totalSteps()}`);
}
