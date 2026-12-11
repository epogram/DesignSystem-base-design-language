import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-file-upload-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-file-upload-page.component.html',
  styleUrl: './bdl-form-file-upload-page.component.scss',
})
export class BdlFormFileUploadPageComponent {
  protected readonly behaviorCols = ['', 'Buttons', 'Drag and drop + button'];
  protected readonly behaviorRows = [
    [
      'Behavior',
      'User clicks on a button that prompts them to their device storage or camera/scanner to upload file(s)',
      'Users can directly drag files into the provided drop zone or select browse to access their device storage',
    ],
    ['Platform', 'Mobile and web', 'Web only'],
  ];

  protected readonly singleMultiCols = ['', 'Single', 'Multiple'];
  protected readonly singleMultiRows = [
    ['File limit', 'One', 'Integer | Infinity'],
    [
      'Content',
      'Use singular language to indicate to the user that there is only one file upload',
      'Let users know the maximum number of files they can upload',
    ],
  ];
}
