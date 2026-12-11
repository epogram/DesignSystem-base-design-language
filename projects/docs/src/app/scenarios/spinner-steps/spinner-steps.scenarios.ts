import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { SpinnerSteps } from '@epogram/bdl/spinner-steps';

/** Cenários do SpinnerSteps — progresso 2/5. */
@Component({
  selector: 'bdl-s-spinner-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SpinnerSteps],
  template: `<div style="display:flex;gap:24px;align-items:center;padding:16px">
    <bdl-spinner-steps [currentStep]="2" [totalSteps]="5" />
    <bdl-spinner-steps [currentStep]="4" [totalSteps]="5" />
  </div>`,
})
export class SpinnerStepsScenario {}
