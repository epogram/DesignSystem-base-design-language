import { CdkTrapFocus } from '@angular/cdk/a11y';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  inject,
  input,
  output,
} from '@angular/core';
import { nextId } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Janela de configuração do editor (link, imagem, tabela...). Fica DENTRO do editor, por cima dele, e não é um
 * `bdl-modal`: o editor já está num modal, e o `transform` do diálogo de fora faria um `position: fixed`
 * aninhado se ancorar no diálogo, não na tela.
 *
 * Foco: entra no primeiro campo (ou no `[data-autofocus]`), o Tab não sai da janela, e o Esc fecha só ela —
 * sem `stopPropagation` o Esc chegaria ao `document` e fecharia também o modal em volta do editor.
 */
@Component({
  selector: 'bdl-he-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, CdkTrapFocus],
  template: `
    <div class="bdl-he-dialog__backdrop" (mousedown)="onBackdrop($event)">
      <div
        class="bdl-he-dialog"
        [class.bdl-he-dialog--wide]="size() === 'wide'"
        [class.bdl-he-dialog--narrow]="size() === 'narrow'"
        [attr.role]="role()"
        aria-modal="true"
        [attr.aria-labelledby]="titleId"
        cdkTrapFocus
        (keydown.escape)="onEscape($event)"
      >
        <header class="bdl-he-dialog__header">
          <h2 class="bdl-he-dialog__title" [id]="titleId">{{ title() }}</h2>
          <button type="button" class="bdl-he-dialog__close" [attr.aria-label]="'common.close' | translate" (click)="closeRequest.emit()">
            <span class="material-symbols-rounded" aria-hidden="true">close</span>
          </button>
        </header>
        <div class="bdl-he-dialog__body">
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export class HtmlEditorDialog {
  readonly title = input.required<string>();
  readonly size = input<'default' | 'wide' | 'narrow'>('default');
  readonly role = input<'dialog' | 'alertdialog'>('dialog');
  readonly closeRequest = output<void>();

  protected readonly titleId = nextId('bdl-he-dialog-title');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      const root = this.host.nativeElement;
      const focusable = 'input:not([type=hidden]):not([disabled]), textarea, select, button:not([disabled]), a[href]';
      // `data-autofocus` pode estar num `bdl-button`: o foco vai ao `<button>` de dentro dele.
      const marked = root.querySelector<HTMLElement>('[data-autofocus]');
      const target =
        (marked && (marked.matches(focusable) ? marked : marked.querySelector<HTMLElement>(focusable))) ??
        root.querySelector<HTMLElement>(
          focusable
            .split(', ')
            .map((s) => `.bdl-he-dialog__body ${s}`)
            .join(', '),
        );
      (target ?? root.querySelector<HTMLElement>('.bdl-he-dialog__close'))?.focus();
    });
  }

  protected onEscape(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.closeRequest.emit();
  }

  /** Clique no fundo escurecido fecha (como cancelar); clique dentro da janela, não. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeRequest.emit();
  }
}
