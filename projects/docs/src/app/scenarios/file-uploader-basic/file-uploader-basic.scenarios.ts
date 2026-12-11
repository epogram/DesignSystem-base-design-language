import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BdlFileUploaderBasic } from '@epogram/bdl/file-uploader-basic';

// file-uploader-basic--file-uploader
@Component({
  selector: 'bdl-fub-default-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic /></div>`,
})
export class FileUploaderBasicScenario {}

// file-uploader-basic--pre-drop
@Component({
  selector: 'bdl-fub-pre-drop-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic /></div>`,
})
export class FileUploaderBasicPreDropScenario {}

// file-uploader-basic--post-drop
@Component({
  selector: 'bdl-fub-post-drop-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic progressMessage="uploading..." [progressAmount]="40" /></div>`,
})
export class FileUploaderBasicPostDropScenario {}

// file-uploader-basic--spinner
@Component({
  selector: 'bdl-fub-spinner-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic progressMessage="Uploading... hang tight." /></div>`,
})
export class FileUploaderBasicSpinnerScenario {}

// file-uploader-basic--progress-bar
@Component({
  selector: 'bdl-fub-progress-bar-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic [progressAmount]="40" progressMessage="Uploading... 8.24 of 45.08MB" /></div>`,
})
export class FileUploaderBasicProgressBarScenario {}

// file-uploader-basic--error
@Component({
  selector: 'bdl-fub-error-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic [progressAmount]="40" progressMessage="Uploading... 8.24 of 45.08MB" errorMessage="Upload failed... connection was lost." /></div>`,
})
export class FileUploaderBasicErrorScenario {}

// file-uploader-basic--disabled
@Component({
  selector: 'bdl-fub-disabled-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlFileUploaderBasic],
  template: `<div style="padding:16px;max-width:480px"><bdl-file-uploader-basic disabled /></div>`,
})
export class FileUploaderBasicDisabledScenario {}
