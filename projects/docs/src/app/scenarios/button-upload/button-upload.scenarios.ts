import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ButtonUpload } from '@epogram/bdl/button-upload';

/** Cenários do ButtonUpload — zona de anexar arquivo. */
@Component({
  selector: 'bdl-s-button-upload',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonUpload],
  template: `<div style="padding:16px;max-width:360px">
    <bdl-button-upload [maxFileSizeMB]="15" />
  </div>`,
})
export class ButtonUploadScenario {}
