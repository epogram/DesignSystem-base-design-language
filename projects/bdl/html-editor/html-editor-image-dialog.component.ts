import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Button } from '@epogram/bdl/button';
import { HtmlEditorDialog } from './html-editor-dialog.component';
import { normalizeUrl } from './html-editor-link-dialog.component';
import { HeImageAlign, HeImageData, HtmlEditorUploadFn } from './html-editor.model';
import { formatBytes, nextId, readAsDataUrl } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

/** O arquivo escolhido vira endereço: pela função de envio do consumidor ou embutido no HTML, até o limite. */
export async function fileToSource(
  file: File,
  kind: 'image' | 'video' | 'audio' | 'file',
  upload: HtmlEditorUploadFn | null,
  maxInline: number,
): Promise<string> {
  if (upload) return upload(file, kind);
  if (file.size > maxInline) {
    throw new Error(
      tr('editor.fileTooBig', { size: formatBytes(file.size), max: formatBytes(maxInline) }),
    );
  }
  return readAsDataUrl(file);
}

const ALIGN_OPTIONS: readonly { value: HeImageAlign; label: string; icon: string }[] = [
  { value: 'none', get label() { return tr('editor.inlineWithText'); }, icon: 'notes' },
  { value: 'left', get label() { return tr('editor.left'); }, icon: 'format_image_left' },
  { value: 'center', get label() { return tr('editor.centered'); }, icon: 'align_horizontal_center' },
  { value: 'right', get label() { return tr('editor.right'); }, icon: 'format_image_right' },
];

@Component({
  selector: 'bdl-he-image-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, ReactiveFormsModule, HtmlEditorDialog, Button],
  template: `
    <bdl-he-dialog [title]="(data() ? 'editor.editImage' : 'editor.insertImage') | translate" (closeRequest)="cancelled.emit()">
      <form class="bdl-he-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="bdl-he-form__row bdl-he-form__row--media">
          <div class="bdl-he-form__field bdl-he-form__grow">
            <label class="bdl-he-form__label" [for]="ids.url">{{ 'editor.enderecoImagemUrl' | translate }}</label>
            <input
              class="bdl-he-form__input"
              type="text"
              inputmode="url"
              autocomplete="off"
              placeholder="https://"
              [id]="ids.url"
              formControlName="url"
              (input)="fileSource.set('')"
            />
            <div class="bdl-he-form__upload">
              <span class="bdl-he-form__or">{{ 'common.or' | translate }}</span>
              <label class="bdl-he-form__file">
                <input type="file" accept="image/*" (change)="onFile($event)" />
                <span class="material-symbols-rounded" aria-hidden="true">upload</span>
                {{ 'editor.enviarComputador' | translate }}
              </label>
              @if (fileName()) {
                <span class="bdl-he-form__file-name">{{ fileName() }}</span>
              }
            </div>
          </div>
          @if (previewSrc()) {
            <img class="bdl-he-form__thumb" [src]="previewSrc()" alt="" (load)="onPreviewLoad($event)" />
          }
        </div>

        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="ids.alt">{{ 'editor.descricaoImagemTextoAlternativo' | translate }}</label>
          <input
            class="bdl-he-form__input"
            type="text"
            [id]="ids.alt"
            formControlName="alt"
            [attr.aria-describedby]="ids.altHint"
          />
          <p class="bdl-he-form__hint" [id]="ids.altHint">{{ 'editor.queImagemMostraPara' | translate }}</p>
        </div>
        <label class="bdl-he-form__check">
          <input type="checkbox" formControlName="decorative" />
          {{ 'editor.imagemDecorativaSemDescricao' | translate }}
        </label>

        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.width">{{ 'editor.largura' | translate }}</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.width" formControlName="width" (input)="onWidth()" />
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.height">{{ 'editor.altura' | translate }}</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.height" formControlName="height" />
          </div>
        </div>
        <label class="bdl-he-form__check">
          <input type="checkbox" formControlName="keepRatio" />
          {{ 'editor.manterProporcao' | translate }}
        </label>

        <fieldset class="bdl-he-form__fieldset">
          <legend class="bdl-he-form__label">{{ 'editor.alinhamento' | translate }}</legend>
          <div class="bdl-he-form__segments">
            @for (option of alignOptions; track option.value) {
              <label class="bdl-he-form__segment">
                <input type="radio" formControlName="align" [value]="option.value" />
                <span class="material-symbols-rounded" aria-hidden="true">{{ option.icon }}</span>
                {{ option.label }}
              </label>
            }
          </div>
        </fieldset>

        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="ids.title">{{ 'editor.tituloAparecePassarMouse' | translate }}</label>
          <input class="bdl-he-form__input" type="text" [id]="ids.title" formControlName="title" />
        </div>

        @if (error()) {
          <p class="bdl-he-form__error" role="alert">{{ error() }}</p>
        }
        <div class="bdl-he-form__footer">
          <span class="bdl-he-form__spacer"></span>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="cancelled.emit()">{{ 'common.cancel' | translate }}</bdl-button>
          <bdl-button kind="primary" size="compact" type="submit" [isLoading]="busy()" [disabled]="busy()">
            {{ (data() ? 'editor.save' : 'editor.insert') | translate }}
          </bdl-button>
        </div>
      </form>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorImageDialog implements OnInit {
  readonly data = input<HeImageData | null>(null);
  readonly upload = input<HtmlEditorUploadFn | null>(null);
  readonly maxInlineSize = input(1024 * 1024);
  readonly submitted = output<HeImageData>();
  readonly cancelled = output<void>();

  protected readonly alignOptions = ALIGN_OPTIONS;
  protected readonly ids = {
    url: nextId('he-img-url'),
    alt: nextId('he-img-alt'),
    altHint: nextId('he-img-alt-hint'),
    width: nextId('he-img-w'),
    height: nextId('he-img-h'),
    title: nextId('he-img-title'),
  };
  protected readonly form = inject(FormBuilder).nonNullable.group({
    url: '',
    alt: '',
    decorative: false,
    width: '',
    height: '',
    keepRatio: true,
    align: 'none' as HeImageAlign,
    title: '',
  });

  protected readonly fileSource = signal('');
  protected readonly fileName = signal('');
  private readonly typedUrl = toSignal(this.form.controls.url.valueChanges, { initialValue: '' });
  protected readonly previewSrc = computed(() => this.fileSource() || normalizeUrl(this.typedUrl()));
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  private ratio = 0;

  ngOnInit(): void {
    const data = this.data();
    if (data) {
      const isData = data.src.startsWith('data:');
      this.form.patchValue({ ...data, url: isData ? '' : data.src });
      if (isData) {
        this.fileSource.set(data.src);
        this.fileName.set('Imagem guardada no texto');
      }
    }
  }

  protected async onFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.error.set(tr('editor.chooseAnImageFilePngJpgGifOrWebp'));
      return;
    }
    this.error.set('');
    this.busy.set(true);
    try {
      const src = await fileToSource(file, 'image', this.upload(), this.maxInlineSize());
      this.fileSource.set(src);
      this.fileName.set(file.name);
      this.form.controls.url.setValue(src.startsWith('data:') ? '' : src);
      if (!this.form.controls.alt.value) {
        this.form.controls.alt.setValue(file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
      }
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : tr('editor.couldNotUploadTheImage'));
    } finally {
      this.busy.set(false);
    }
  }

  protected onPreviewLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (!img.naturalWidth) return;
    this.ratio = img.naturalHeight / img.naturalWidth;
  }

  protected onWidth(): void {
    const { width, keepRatio } = this.form.getRawValue();
    const px = /^\d+(?:px)?$/.test(width.trim()) ? parseInt(width, 10) : 0;
    if (keepRatio && this.ratio && px) this.form.controls.height.setValue(String(Math.round(px * this.ratio)));
    if (keepRatio && !px) this.form.controls.height.setValue('');
  }

  protected submit(): void {
    const value = this.form.getRawValue();
    const src = this.fileSource() || normalizeUrl(value.url);
    if (!src) {
      this.error.set(tr('editor.enterTheImageAddressOrUploadAFile'));
      return;
    }
    if (!value.decorative && !value.alt.trim()) {
      this.error.set(tr('editor.describeTheImageOrCheckDecorativeImage'));
      return;
    }
    this.submitted.emit({
      src,
      alt: value.decorative ? '' : value.alt.trim(),
      decorative: value.decorative,
      width: value.width.trim(),
      height: value.height.trim(),
      align: value.align,
      title: value.title.trim(),
    });
  }
}
