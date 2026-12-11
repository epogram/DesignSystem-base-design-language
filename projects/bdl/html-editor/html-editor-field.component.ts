import { CdkTrapFocus } from '@angular/cdk/a11y';
import { DomPortalOutlet, TemplatePortal } from '@angular/cdk/portal';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  TemplateRef,
  ViewContainerRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BdlModal, BdlModalHeader } from '@epogram/bdl/modal';
import { BdlHtmlEditor } from './html-editor.component';
import { HtmlEditorSaveMode, HtmlEditorUploadFn } from './html-editor.model';
import { nextId } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';

/** O tempo da saída do `bdl-modal` (timing400): o editor só desmonta depois dela. */
const MODAL_EXIT_MS = 400;

/**
 * Campo de HTML: um textarea (somente leitura) com o código, que abre o editor visual num modal grande.
 *
 * Clicar no campo, apertar Enter nele ou usar "Abrir editor" abre o modal. Fechar o modal — Salvar, o X,
 * Esc ou clique fora — leva o HTML do editor para o campo. Descartar (no menu do Salvar) fecha sem levar.
 *
 * O modal não fica onde o campo está: vai para o `.bdl-root` (onde moram os tokens do tema) por um portal.
 * Um ancestral com `transform` — a animação de entrada das etapas do wizard, por exemplo — prenderia o
 * `position: fixed` dele dentro da coluna do formulário.
 *
 * É um `ControlValueAccessor`: `formControlName` recebe o HTML. O campo não abre ao ganhar foco pelo Tab
 * (mudar de contexto no foco reprova a WCAG 3.2.1); abre só por ação da pessoa.
 *
 * @example
 * ```html
 * <label for="desc">Descrição</label>
 * <bdl-html-editor-field inputId="desc" formControlName="description" modalTitle="Descrição do programa" />
 * ```
 */
@Component({
  selector: 'bdl-html-editor-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, BdlModal, BdlModalHeader, BdlHtmlEditor, CdkTrapFocus],
  styleUrls: ['../input/input.component.scss', '../textarea/textarea.component.scss', './html-editor-field.component.scss'],
  host: { class: 'bdl-html-editor-field' },
  template: `
    <div [class]="boxClass()" data-baseweb="textarea">
      <div class="bdl-input__root">
        <div class="bdl-input__container">
          <textarea
            #trigger
            class="bdl-input__field bdl-textarea__field bdl-hef__textarea"
            readonly
            aria-haspopup="dialog"
            [attr.id]="inputId() || null"
            [value]="value()"
            [attr.rows]="rows()"
            [attr.placeholder]="placeholder() || null"
            [attr.aria-label]="ariaLabel() || null"
            [attr.aria-describedby]="hintId"
            [attr.aria-invalid]="error() || null"
            [disabled]="isDisabled()"
            (click)="open()"
            (keydown.enter)="onEnter($event)"
            (blur)="onTouched()"
          ></textarea>
        </div>
      </div>
    </div>
    <div class="bdl-hef__bar">
      <p class="bdl-hef__hint" [id]="hintId">{{ 'bdl.htmlField.hint' | translate }}</p>
      <button type="button" class="bdl-hef__open" [disabled]="isDisabled()" (click)="open()">
        <span class="material-symbols-rounded" aria-hidden="true">edit_note</span>
        {{ 'bdl.htmlField.open' | translate }}
      </button>
    </div>

    <ng-template #modal>
      <!-- O Tab fica dentro do modal inteiro (o X do modal incluído) enquanto ele está aberto. -->
      <bdl-modal class="bdl-hef-modal" size="full" [isOpen]="isOpen()" [cdkTrapFocus]="isOpen()" (modalClose)="close()">
        <bdl-modal-header>{{ modalTitle() }}</bdl-modal-header>
        <div class="bdl-hef-modal__body">
          <bdl-html-editor
            height="100%"
            [value]="draft()"
            [placeholder]="placeholder()"
            [ariaLabel]="modalTitle()"
            [uploadFile]="uploadFile()"
            [maxInlineFileSize]="maxInlineFileSize()"
            [showSave]="true"
            (saveRequest)="onSave($event)"
            (discardRequest)="discard()"
          />
        </div>
      </bdl-modal>
    </ng-template>
  `,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BdlHtmlEditorField), multi: true }],
})
export class BdlHtmlEditorField implements ControlValueAccessor {
  /** `id` do textarea, para o `<label for>` de fora alcançá-lo. */
  readonly inputId = input('');
  readonly placeholder = input('');
  readonly ariaLabel = input('');
  readonly modalTitle = input('Editor HTML');
  readonly rows = input(6);
  readonly error = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly uploadFile = input<HtmlEditorUploadFn | null>(null);
  readonly maxInlineFileSize = input(1024 * 1024);

  readonly valueChange = output<string>();

  protected readonly value = signal('');
  /** O que o editor recebe ao abrir: o valor daquele momento (o editor não muda o campo até fechar). */
  protected readonly draft = signal('');
  protected readonly isOpen = signal(false);
  protected readonly hintId = nextId('bdl-hef-hint');

  private readonly cvaDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());
  protected readonly boxClass = computed(() =>
    [
      'bdl-input',
      'bdl-input--default',
      'bdl-hef__box',
      this.error() ? 'bdl-input--error' : '',
      this.isDisabled() ? 'bdl-input--disabled' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  private readonly editor = viewChild(BdlHtmlEditor);
  private readonly trigger = viewChild.required<ElementRef<HTMLTextAreaElement>>('trigger');
  private readonly modal = viewChild.required<TemplateRef<unknown>>('modal');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly injector = inject(Injector);
  private outlet: DomPortalOutlet | null = null;
  private unmountTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.unmountTimer) clearTimeout(this.unmountTimer);
      this.outlet?.dispose();
    });
  }

  open(): void {
    if (this.isDisabled() || this.isOpen()) return;
    if (this.unmountTimer) {
      clearTimeout(this.unmountTimer);
      this.unmountTimer = null;
    }
    this.draft.set(this.value());
    if (!this.outlet) {
      // Um contêiner só do portal: o `dispose()` do CDK remove o elemento de destino junto — passar o
      // `.bdl-root` direto apagava o shell inteiro quando o campo saía da tela.
      const doc = this.host.nativeElement.ownerDocument;
      const root = this.host.nativeElement.closest('.bdl-root') ?? doc.body;
      const holder = doc.createElement('div');
      holder.className = 'bdl-hef-portal';
      root.appendChild(holder);
      this.outlet = new DomPortalOutlet(holder);
    }
    if (!this.outlet.hasAttached()) this.outlet.attach(new TemplatePortal(this.modal(), this.viewContainer));
    this.isOpen.set(true);
    afterNextRender(() => this.editor()?.focus(), { injector: this.injector });
  }

  /** Fechar = levar o HTML para o campo (pedido do usuário: "quando o modal for fechado o texto é inserido"). */
  protected close(): void {
    if (!this.isOpen()) return;
    this.commit();
    this.hide();
  }

  protected onSave(mode: HtmlEditorSaveMode): void {
    this.commit();
    if (mode === 'close') this.hide();
  }

  protected discard(): void {
    this.hide();
  }

  protected onEnter(event: Event): void {
    event.preventDefault();
    this.open();
  }

  private commit(): void {
    const editor = this.editor();
    if (!editor) return;
    const html = editor.currentHtml();
    if (html === this.value()) return;
    this.value.set(html);
    this.valueChange.emit(html);
    this.onChange(html);
  }

  private hide(): void {
    this.isOpen.set(false);
    this.onTouched();
    // O conteúdo sai depois da animação de saída, para o modal não esvaziar enquanto some.
    this.unmountTimer = setTimeout(() => {
      this.outlet?.detach();
      this.unmountTimer = null;
    }, MODAL_EXIT_MS);
    afterNextRender(() => this.trigger().nativeElement.focus(), { injector: this.injector });
  }

  // ── ControlValueAccessor ──
  private onChange: (value: string) => void = () => undefined;
  protected onTouched: () => void = () => undefined;
  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
