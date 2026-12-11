import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-form-stepper-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-form-stepper-page.component.html',
  styleUrl: './bdl-form-stepper-page.component.scss',
})
export class BdlFormStepperPageComponent {}
