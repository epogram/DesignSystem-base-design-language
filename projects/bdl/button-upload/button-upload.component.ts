import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  ElementRef,
  input,
  output,
  signal,
  viewChild,
  inject,
} from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

/**
 * ButtonUpload — botão de anexar arquivo (clique/arrastar) com preview e erro.
 * Migração do @shared/components/button-upload para o BDL: estilos via --bdl-*
 * (marca em --bdl-destaque). API preservada. Seletor bdl-button-upload; classe ButtonUpload.
 */
@Component({
  selector: 'bdl-button-upload',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './button-upload.component.html',
  styleUrl: './button-upload.component.scss',
})
export class ButtonUpload {
  private readonly translate = inject(TranslateService);

  readonly accept = input('');
  readonly maxFileSizeMB = input(15);
  readonly multiple = input(false);

  readonly fileChange = output<File | null>();

  readonly isDragging = signal(false);
  readonly attachedFile = signal<File | null>(null);
  readonly errorMessage = signal('');

  readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  openFilePicker(): void {
    this.fileInput()?.nativeElement.click();
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDragLeave(): void {
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
    const file = event.dataTransfer?.files[0];
    if (file) this.processFile(file);
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.processFile(file);
  }

  removeFile(event: Event): void {
    event.stopPropagation();
    this.attachedFile.set(null);
    this.errorMessage.set('');
    this.fileChange.emit(null);
    const input = this.fileInput()?.nativeElement;
    if (input) input.value = '';
  }

  private processFile(file: File): void {
    const maxBytes = this.maxFileSizeMB() * 1024 * 1024;
    if (file.size > maxBytes) {
      this.errorMessage.set(this.translate.instant('bdl.upload.tooLarge', { size: this.maxFileSizeMB() }));
      return;
    }
    this.errorMessage.set('');
    this.attachedFile.set(file);
    this.fileChange.emit(file);
  }
}
