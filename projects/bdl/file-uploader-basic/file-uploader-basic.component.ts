import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ProgressBar } from '@epogram/bdl/progress-bar';
import { Spinner } from '@epogram/bdl/spinner';
import { Button } from '@epogram/bdl/button';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'bdl-file-uploader-basic',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, ProgressBar, Spinner, Button],
  styleUrl: './file-uploader-basic.component.scss',
  template: `
    <div class="bdl-fub" data-baseweb="file-uploader-basic">
      <div
        class="bdl-fub__dropzone"
        [class.bdl-fub__dropzone--drag-active]="isDragActive()"
        [class.bdl-fub__dropzone--after-drop]="afterFileDrop()"
        [class.bdl-fub__dropzone--disabled]="disabled()"
        (dragenter)="onDragEnter($event)"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)"
      >
        @if (!afterFileDrop()) {
          <div class="bdl-fub__content-msg">{{ 'bdl.uploader.drop' | translate }}</div>
          <div class="bdl-fub__separator">or</div>
          <bdl-button
            kind="secondary"
            shape="pill"
            size="compact"
            [disabled]="disabled()"
            (buttonClick)="openFileDialog()"
          >{{ 'bdl.uploader.browse' | translate }}</bdl-button>
        } @else {
          @if (hasProgressAmount()) {
            <bdl-progress-bar
              [value]="progressAmount() ?? 0"
              [intent]="errorMessage() ? 'negative' : undefined"
            />
          } @else if (!errorMessage()) {
            <bdl-spinner size="medium" />
          }

          @if (errorMessage()) {
            <div class="bdl-fub__error-msg">{{ errorMessage() }}</div>
            <bdl-button kind="tertiary" (buttonClick)="retryClick.emit()">{{ 'common.retry' | translate }}</bdl-button>
          } @else {
            <div class="bdl-fub__content-msg bdl-fub__content-msg--after">{{ progressMessage() }}</div>
            <bdl-button
              kind="tertiary"
              (buttonClick)="cancelClick.emit()"
              style="color:var(--bdl-content-negative)"
            >{{ 'common.cancel' | translate }}</bdl-button>
          }
        }
      </div>

      <input
        #fileInput
        class="bdl-fub__input"
        type="file"
        [attr.accept]="acceptAttr()"
        [multiple]="multiple()"
        [disabled]="disabled()"
        aria-hidden="true"
        tabindex="-1"
        (change)="onFileInputChange($event)"
      />
    </div>
  `,
})
export class BdlFileUploaderBasic {
  readonly accept = input<string | string[]>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly multiple = input(true, { transform: booleanAttribute });
  readonly progressAmount = input<number | null>(null);
  readonly progressMessage = input('');
  readonly errorMessage = input('');

  readonly fileDrop = output<File[]>();
  readonly retryClick = output<void>();
  readonly cancelClick = output<void>();

  private readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  protected readonly isDragActive = signal(false);

  protected readonly afterFileDrop = computed(
    () => !!(this.progressAmount() !== null || this.progressMessage() || this.errorMessage()),
  );

  protected readonly hasProgressAmount = computed(() => typeof this.progressAmount() === 'number');

  protected readonly acceptAttr = computed(() => {
    const a = this.accept();
    if (!a) return undefined;
    return Array.isArray(a) ? a.join(',') : a;
  });

  protected openFileDialog(): void {
    if (!this.disabled()) {
      this.fileInput()?.nativeElement.click();
    }
  }

  protected onFileInputChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    if (files.length) this.fileDrop.emit(files);
    input.value = '';
  }

  protected onDragEnter(e: DragEvent): void {
    e.preventDefault();
    if (!this.disabled() && !this.afterFileDrop()) this.isDragActive.set(true);
  }

  protected onDragOver(e: DragEvent): void {
    e.preventDefault();
    if (!this.disabled() && !this.afterFileDrop()) this.isDragActive.set(true);
  }

  protected onDragLeave(e: DragEvent): void {
    this.isDragActive.set(false);
  }

  protected onDrop(e: DragEvent): void {
    e.preventDefault();
    this.isDragActive.set(false);
    if (this.disabled() || this.afterFileDrop()) return;
    const files = e.dataTransfer?.files ? Array.from(e.dataTransfer.files) : [];
    if (files.length) this.fileDrop.emit(files);
  }
}
