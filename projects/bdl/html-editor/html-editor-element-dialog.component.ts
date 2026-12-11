import { ChangeDetectionStrategy, Component, ViewEncapsulation, output, signal } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { HtmlEditorCode } from './html-editor-code.component';
import { HtmlEditorDialog } from './html-editor-dialog.component';
import { HTML_SNIPPETS } from './html-editor.data';
import { sanitizeEditorHtml } from './html-editor.sanitize';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

/** "Elemento HTML": um modelo pronto (seção, bloco recolhível, caixa de destaque...) ou HTML escrito à mão. */
@Component({
  selector: 'bdl-he-element-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, HtmlEditorDialog, HtmlEditorCode, Button],
  template: `
    <bdl-he-dialog [title]="'editor.inserirElementoHtml' | translate" size="wide" (closeRequest)="cancelled.emit()">
      <div class="bdl-he-element">
        <div class="bdl-he-element__snippets" role="group" [attr.aria-label]="'editor.modelos' | translate">
          @for (snippet of snippets; track snippet.id) {
            <button
              type="button"
              class="bdl-he-element__snippet"
              [attr.aria-pressed]="chosen() === snippet.id"
              (click)="choose(snippet.id, snippet.html)"
            >
              {{ snippet.label }}
            </button>
          }
        </div>
        <div class="bdl-he-element__code">
          <bdl-he-code [value]="code()" [ariaLabel]="'editor.htmlElemento' | translate" (valueChange)="onCode($event)" />
        </div>
        <p class="bdl-he-form__hint">{{ 'editor.scriptsFormulariosEventosOnclick' | translate }}</p>
        @if (error()) {
          <p class="bdl-he-form__error" role="alert">{{ error() }}</p>
        }
        <div class="bdl-he-form__footer">
          <span class="bdl-he-form__spacer"></span>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="cancelled.emit()">{{ 'common.cancel' | translate }}</bdl-button>
          <bdl-button kind="primary" size="compact" (buttonClick)="submit()">{{ 'editor.inserir' | translate }}</bdl-button>
        </div>
      </div>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorElementDialog {
  readonly submitted = output<string>();
  readonly cancelled = output<void>();

  protected readonly snippets = HTML_SNIPPETS;
  protected readonly chosen = signal(HTML_SNIPPETS[0].id);
  protected readonly code = signal(HTML_SNIPPETS[0].html);
  protected readonly error = signal('');

  protected choose(id: string, html: string): void {
    this.chosen.set(id);
    this.code.set(html);
    this.error.set('');
  }

  protected onCode(value: string): void {
    this.code.set(value);
    this.chosen.set('');
  }

  protected submit(): void {
    const html = sanitizeEditorHtml(this.code()).trim();
    if (!html) {
      this.error.set(tr('editor.nothingWasLeftToInsertAfterCleaning'));
      return;
    }
    this.submitted.emit(html);
  }
}
