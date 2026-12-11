import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-text-field-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-text-field-page.component.html',
  styleUrl: './bdl-form-text-field-page.component.scss',
})
export class BdlFormTextFieldPageComponent {
  protected readonly validationCols = ['', 'Error / Success', 'Incomplete / Complete'];
  protected readonly validationRows = [
    ['Input validation', 'Yes', 'No'],
    ['Field validation', 'No', 'Yes'],
  ];

  protected readonly disabledCols = ['', 'Disabled', 'Read-only'];
  protected readonly disabledRows = [
    ['Focusable', 'No', 'Yes'],
    ['Included in Tab navigation', 'No', 'Yes'],
    ['Value passed on Submit', 'No', 'Yes'],
  ];

  protected readonly readonlyCols = ['Use case', 'Read-only', 'Plaintext / List item'];
  protected readonly readonlyRows = [
    ['Not all field data is locked', 'Yes', 'No'],
    ['All required fields are filled out', 'No', 'Yes'],
    ['User is reviewing the form', 'No', 'Yes'],
  ];
}
