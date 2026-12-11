import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { BdlStepper } from '@epogram/bdl/stepper';

/** Scenario portada de `src/stepper/__tests__/stepper.scenario.tsx`. */
@Component({
  selector: 'bdl-s-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStepper],
  template: `
    <div>
      <bdl-stepper [value]="value()" (valueChange)="value.set($event)" />
      <bdl-stepper [value]="0" [disabled]="true" (valueChange)="value.set($event)" />
    </div>
  `,
})
export class StepperScenario {
  protected readonly value = signal(0);
}
