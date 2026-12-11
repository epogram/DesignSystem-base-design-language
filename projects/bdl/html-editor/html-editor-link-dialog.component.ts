import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Button } from '@epogram/bdl/button';
import { HtmlEditorDialog } from './html-editor-dialog.component';
import { HeLinkData } from './html-editor.model';
import { nextId } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

/** Endereço digitado sem esquema ("site.com.br") vira https; caminho, âncora, e-mail e telefone ficam como estão. */
export function normalizeUrl(raw: string): string {
  const url = raw.trim();
  if (!url) return '';
  if (/^(?:https?:|mailto:|tel:|#|\/|\.\/|\.\.\/|\?)/i.test(url)) return url;
  if (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(url)) return `mailto:${url}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return '';
  return `https://${url}`;
}

@Component({
  selector: 'bdl-he-link-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, ReactiveFormsModule, HtmlEditorDialog, Button],
  template: `
    <bdl-he-dialog [title]="(editing() ? 'editor.editLink' : 'editor.insertLink') | translate" (closeRequest)="cancelled.emit()">
      <form class="bdl-he-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="ids.url">{{ 'editor.enderecoUrl' | translate }}</label>
          <input
            class="bdl-he-form__input"
            type="text"
            inputmode="url"
            autocomplete="off"
            placeholder="https://"
            [id]="ids.url"
            formControlName="url"
            [attr.aria-invalid]="showError() ? true : null"
            [attr.aria-describedby]="showError() ? ids.error : null"
          />
          @if (showError()) {
            <p class="bdl-he-form__error" [id]="ids.error">
              {{ 'editor.informeEnderecoQueComece' | translate }}
            </p>
          }
        </div>
        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="ids.text">{{ 'editor.textoLink' | translate }}</label>
          <input class="bdl-he-form__input" type="text" [id]="ids.text" formControlName="text" />
        </div>
        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="ids.title">{{ 'editor.tituloAparecePassarMouse' | translate }}</label>
          <input class="bdl-he-form__input" type="text" [id]="ids.title" formControlName="title" />
        </div>
        <label class="bdl-he-form__check">
          <input type="checkbox" formControlName="newTab" />
          {{ 'editor.abrirNovaAba' | translate }}
        </label>
        <div class="bdl-he-form__footer">
          @if (editing()) {
            <bdl-button kind="dangerTertiary" size="compact" (buttonClick)="removed.emit()">{{ 'editor.removerLink' | translate }}</bdl-button>
          }
          <span class="bdl-he-form__spacer"></span>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="cancelled.emit()">{{ 'common.cancel' | translate }}</bdl-button>
          <bdl-button kind="primary" size="compact" type="submit">{{ (editing() ? 'editor.save' : 'editor.insert') | translate }}</bdl-button>
        </div>
      </form>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorLinkDialog implements OnInit {
  readonly data = input.required<HeLinkData>();
  readonly editing = input(false);
  readonly submitted = output<HeLinkData>();
  readonly removed = output<void>();
  readonly cancelled = output<void>();

  protected readonly ids = { url: nextId('he-link-url'), text: nextId('he-link-text'), title: nextId('he-link-title'), error: nextId('he-link-error') };
  protected readonly form = inject(FormBuilder).nonNullable.group({ url: '', text: '', title: '', newTab: false });
  protected readonly showError = signal(false);

  ngOnInit(): void {
    this.form.setValue({ ...this.data() });
  }

  protected submit(): void {
    const value = this.form.getRawValue();
    const url = normalizeUrl(value.url);
    if (!url) {
      this.showError.set(true);
      return;
    }
    this.submitted.emit({ ...value, url, text: value.text.trim() || url });
  }
}
