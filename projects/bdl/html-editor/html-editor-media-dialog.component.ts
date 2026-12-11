import {
  ChangeDetectionStrategy,
  Component,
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
import { fileToSource } from './html-editor-image-dialog.component';
import { normalizeUrl } from './html-editor-link-dialog.component';
import { HtmlEditorUploadFn } from './html-editor.model';
import { sanitizeEditorHtml } from './html-editor.sanitize';
import { escapeHtml, nextId } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

type MediaKind = 'video' | 'audio';

/** Endereço de página do YouTube/Vimeo vira o endereço do player incorporável. */
export function embedUrl(url: string): string | null {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}

function kindOfUrl(url: string): MediaKind {
  return /\.(?:mp3|wav|ogg|oga|m4a|aac|flac|opus)(?:[?#]|$)/i.test(url) || url.startsWith('data:audio/') ? 'audio' : 'video';
}

function sizeAttrs(width: string, height: string): string {
  const w = width.trim();
  const h = height.trim();
  return `${w ? ` width="${escapeHtml(w)}"` : ''}${h ? ` height="${escapeHtml(h)}"` : ''}`;
}

/**
 * "Inserir vídeo" e "Inserir mídia". Vídeo: YouTube/Vimeo entram como player incorporado (`<iframe>`); arquivo ou
 * endereço direto, como `<video controls>`. Mídia: também áudio (`<audio controls>`) e código de incorporação colado,
 * que passa pela mesma limpeza do editor (sai `<script>`, fica o `<iframe>` https de outro site).
 */
@Component({
  selector: 'bdl-he-media-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, ReactiveFormsModule, HtmlEditorDialog, Button],
  template: `
    <bdl-he-dialog [title]="(mode() === 'video' ? 'editor.insertVideo' : 'editor.insertMedia') | translate" (closeRequest)="cancelled.emit()">
      <form class="bdl-he-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        @if (mode() === 'media') {
          <fieldset class="bdl-he-form__fieldset">
            <legend class="bdl-he-form__label">{{ 'inscriptions.detail.origin' | translate }}</legend>
            <div class="bdl-he-form__segments">
              <label class="bdl-he-form__segment">
                <input type="radio" formControlName="source" value="url" />
                <span class="material-symbols-rounded" aria-hidden="true">link</span>
                {{ 'editor.arquivoEndereco' | translate }}
              </label>
              <label class="bdl-he-form__segment">
                <input type="radio" formControlName="source" value="embed" />
                <span class="material-symbols-rounded" aria-hidden="true">code</span>
                {{ 'editor.codigoIncorporacao' | translate }}
              </label>
            </div>
          </fieldset>
        }

        @if (source() === 'url') {
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.url">
              {{ (mode() === 'video' ? 'editor.videoAddressYoutubeVimeoOrFile' : 'editor.audioOrVideoAddress') | translate }}
            </label>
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
                <input type="file" [attr.accept]="mode() === 'video' ? 'video/*' : 'audio/*,video/*'" (change)="onFile($event)" />
                <span class="material-symbols-rounded" aria-hidden="true">upload</span>
                {{ 'editor.enviarComputador' | translate }}
              </label>
              @if (fileName()) {
                <span class="bdl-he-form__file-name">{{ fileName() }}</span>
              }
            </div>
            @if (isEmbed()) {
              <p class="bdl-he-form__hint">{{ 'editor.entraComoPlayerIncorporado' | translate }}</p>
            }
          </div>
        } @else {
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.embed">{{ 'editor.codigoIncorporacao' | translate }}</label>
            <textarea
              class="bdl-he-form__input bdl-he-form__textarea"
              rows="5"
              spellcheck="false"
              [id]="ids.embed"
              formControlName="embed"
              placeholder='<iframe src="https://..."></iframe>'
              [attr.aria-describedby]="ids.embedHint"
            ></textarea>
            <p class="bdl-he-form__hint" [id]="ids.embedHint">
              {{ 'editor.entramQuadrosIframeCom' | translate }}
            </p>
          </div>
        }

        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="ids.title">{{ 'editor.tituloLidoPeloLeitor' | translate }}</label>
          <input class="bdl-he-form__input" type="text" [id]="ids.title" formControlName="title" />
        </div>
        <div class="bdl-he-form__row">
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.width">{{ 'editor.largura' | translate }}</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.width" formControlName="width" />
          </div>
          <div class="bdl-he-form__field">
            <label class="bdl-he-form__label" [for]="ids.height">{{ 'editor.altura' | translate }}</label>
            <input class="bdl-he-form__input" type="text" [id]="ids.height" formControlName="height" />
          </div>
        </div>

        @if (error()) {
          <p class="bdl-he-form__error" role="alert">{{ error() }}</p>
        }
        <div class="bdl-he-form__footer">
          <span class="bdl-he-form__spacer"></span>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="cancelled.emit()">{{ 'common.cancel' | translate }}</bdl-button>
          <bdl-button kind="primary" size="compact" type="submit" [isLoading]="busy()" [disabled]="busy()">{{ 'editor.inserir' | translate }}</bdl-button>
        </div>
      </form>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorMediaDialog {
  readonly mode = input<'video' | 'media'>('video');
  readonly upload = input<HtmlEditorUploadFn | null>(null);
  readonly maxInlineSize = input(1024 * 1024);
  /** O HTML do elemento de mídia, pronto para entrar no texto. */
  readonly submitted = output<string>();
  readonly cancelled = output<void>();

  protected readonly ids = {
    url: nextId('he-media-url'),
    embed: nextId('he-media-embed'),
    embedHint: nextId('he-media-embed-hint'),
    title: nextId('he-media-title'),
    width: nextId('he-media-w'),
    height: nextId('he-media-h'),
  };
  protected readonly form = inject(FormBuilder).nonNullable.group({
    source: 'url' as 'url' | 'embed',
    url: '',
    embed: '',
    title: '',
    width: '560',
    height: '315',
  });
  protected readonly source = toSignal(this.form.controls.source.valueChanges, { initialValue: 'url' as 'url' | 'embed' });
  private readonly typedUrl = toSignal(this.form.controls.url.valueChanges, { initialValue: '' });
  protected readonly isEmbed = computed(() => !this.fileSource() && !!embedUrl(this.typedUrl()));
  protected readonly fileSource = signal('');
  private readonly fileKind = signal<MediaKind>('video');
  protected readonly fileName = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  protected async onFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const kind: MediaKind | null = file.type.startsWith('audio/') ? 'audio' : file.type.startsWith('video/') ? 'video' : null;
    if (!kind || (this.mode() === 'video' && kind !== 'video')) {
      this.error.set(tr(this.mode() === 'video' ? 'editor.chooseAVideoFile' : 'editor.chooseAnAudioOrVideoFile'));
      return;
    }
    this.error.set('');
    this.busy.set(true);
    try {
      this.fileSource.set(await fileToSource(file, kind, this.upload(), this.maxInlineSize()));
      this.fileKind.set(kind);
      this.fileName.set(file.name);
      this.form.controls.url.setValue('');
      if (!this.form.controls.title.value) this.form.controls.title.setValue(file.name.replace(/\.[^.]+$/, ''));
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : tr('editor.couldNotUploadTheFile'));
    } finally {
      this.busy.set(false);
    }
  }

  protected submit(): void {
    const value = this.form.getRawValue();
    const title = escapeHtml(value.title.trim());
    const size = sizeAttrs(value.width, value.height);

    if (value.source === 'embed' && this.mode() === 'media') {
      const html = sanitizeEditorHtml(value.embed).trim();
      if (!html) {
        this.error.set(tr('editor.theCodeHasNothingThatCanBeInsertedOnlyHt'));
        return;
      }
      this.submitted.emit(html);
      return;
    }

    const src = this.fileSource() || normalizeUrl(value.url);
    if (!src) {
      this.error.set(tr('editor.enterTheAddressOrUploadAFile'));
      return;
    }
    const player = this.fileSource() ? null : embedUrl(src);
    if (player) {
      this.submitted.emit(
        `<iframe src="${player}"${size} title="${title || tr('editor.video2')}" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`,
      );
      return;
    }
    const kind = this.fileSource() ? this.fileKind() : kindOfUrl(src);
    const label = title ? ` title="${title}"` : '';
    this.submitted.emit(
      kind === 'audio'
        ? `<audio controls src="${escapeHtml(src)}"${label}></audio>`
        : `<video controls src="${escapeHtml(src)}"${size}${label}></video>`,
    );
  }
}
