import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-pin-code-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-pin-code-page.component.html',
  styleUrl: './bdl-form-pin-code-page.component.scss',
})
export class BdlFormPinCodePageComponent {
  protected readonly maskedCols = ['Type', 'Use cases'];
  protected readonly maskedRows = [
    [
      'Masked',
      'Masking PIN code fields (replacing the actual digits with dots) is generally recommended for security reasons, especially in situations where the input is sensitive and private (ex: bank account, card PIN code, etc.)',
    ],
    [
      'Unmasked',
      'In non-sensitive scenarios, plaintext display may be used for clarity and ease of instruction, especially when a user has to manually type in a code (ex: someone verbally dictating a code vs being able to paste it in)',
    ],
  ];
}
