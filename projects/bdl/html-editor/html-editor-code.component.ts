import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  computed,
  input,
  linkedSignal,
  output,
  viewChild,
} from '@angular/core';
import { highlightHtml } from './html-editor.utils';
import { tr } from '@epogram/bdl';

/**
 * Código HTML com realce de sintaxe. É um `<textarea>` de verdade (cursor, seleção, desfazer, colar e leitor de
 * tela nativos) com o texto transparente, por cima de um `<pre>` que desenha o mesmo texto colorido. Os dois
 * rolam juntos. Somente leitura: o mesmo desenho, sem edição.
 *
 * O Tab não insere tabulação: segue para o próximo controle, para o teclado nunca ficar preso aqui.
 */
@Component({
  selector: 'bdl-he-code',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'bdl-he-code-host' },
  template: `
    <div class="bdl-he-code" [class.bdl-he-code--readonly]="readonly()">
      <pre #highlight class="bdl-he-code__highlight" aria-hidden="true"><code [innerHTML]="highlighted()"></code></pre>
      <textarea
        #field
        class="bdl-he-code__input"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        wrap="soft"
        [attr.data-autofocus]="autofocus() ? '' : null"
        [value]="text()"
        [readOnly]="readonly()"
        [attr.aria-label]="ariaLabel()"
        (input)="onInput($event)"
        (scroll)="syncScroll()"
      ></textarea>
    </div>
  `,
})
export class HtmlEditorCode {
  readonly value = input('');
  readonly readonly = input(false);
  readonly ariaLabel = input(tr('editor.htmlCode'));
  readonly autofocus = input(false);
  readonly valueChange = output<string>();

  protected readonly text = linkedSignal(() => this.value());
  protected readonly highlighted = computed(() => highlightHtml(this.text()));

  private readonly highlight = viewChild.required<ElementRef<HTMLPreElement>>('highlight');
  private readonly field = viewChild.required<ElementRef<HTMLTextAreaElement>>('field');

  protected onInput(event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.text.set(value);
    this.valueChange.emit(value);
    this.syncScroll();
  }

  protected syncScroll(): void {
    const pre = this.highlight().nativeElement;
    const area = this.field().nativeElement;
    pre.scrollTop = area.scrollTop;
    pre.scrollLeft = area.scrollLeft;
  }

  focus(): void {
    this.field().nativeElement.focus();
  }
}
