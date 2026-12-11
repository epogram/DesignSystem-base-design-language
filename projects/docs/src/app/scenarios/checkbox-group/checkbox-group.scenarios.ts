import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CheckboxGroup, CheckboxOption } from '@epogram/bdl/checkbox-group';

/** Cenários do CheckboxGroup — grupo controlado por FormControl. */
@Component({
  selector: 'bdl-s-checkbox-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CheckboxGroup, ReactiveFormsModule],
  template: `<div style="padding:16px;max-width:360px">
    <bdl-checkbox-group
      label="Interesses"
      [options]="options"
      [formControl]="control"
    />
  </div>`,
})
export class CheckboxGroupScenario {
  protected readonly options: CheckboxOption[] = [
    { label: 'Mercado de Trabalho', value: 'mercado' },
    { label: 'Tecnologia', value: 'tech' },
    { label: 'Startups', value: 'startups' },
    { label: 'Economia', value: 'economia' },
  ];
  protected readonly control = new FormControl<string[]>(['tech', 'startups']);
}
