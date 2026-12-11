import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Button } from '@epogram/bdl/button';
import { EmojiPicker } from '@epogram/bdl/emoji-picker';
import { HtmlEditorCharsDialog } from './html-editor-chars-dialog.component';
import { HtmlEditorCode } from './html-editor-code.component';
import { HtmlEditorDialog } from './html-editor-dialog.component';
import { HtmlEditorElementDialog } from './html-editor-element-dialog.component';
import { HtmlEditorFindBar } from './html-editor-find-bar.component';
import { HtmlEditorImageDialog, fileToSource } from './html-editor-image-dialog.component';
import { HtmlEditorLinkDialog } from './html-editor-link-dialog.component';
import { HtmlEditorMediaDialog } from './html-editor-media-dialog.component';
import { HtmlEditorMenu } from './html-editor-menu.component';
import { HtmlEditorCellDialog, HtmlEditorTableDialog, toHexColor } from './html-editor-table-dialog.component';
import {
  BLOCK_STYLES,
  BULLET_STYLES,
  DEFAULT_HIGHLIGHT_COLOR,
  DEFAULT_TEXT_COLOR,
  FONTS,
  FONT_SIZES,
  FORMAT_PRESETS,
  HEADINGS,
  LINE_HEIGHTS,
  NUMBER_STYLES,
  PALETTE,
  PALETTE_COLUMNS,
} from './html-editor.data';
import {
  EMPTY_FORMAT_STATE,
  HeCellData,
  HeDialog,
  HeFormatState,
  HeImageAlign,
  HeImageData,
  HeLinkData,
  HeMenuCloseReason,
  HeMenuItem,
  HeTableData,
  HtmlEditorSaveMode,
  HtmlEditorUploadFn,
} from './html-editor.model';
import { cleanPastedHtml, sanitizeEditorHtml } from './html-editor.sanitize';
import {
  EditorHistory,
  Snapshot,
  TEXT_BLOCK_SELECTOR,
  caretAtEnd,
  closestIn,
  currentRange,
  deserializeRange,
  elementOf,
  insertBlock,
  insertInline,
  isInside,
  selectRange,
  selectedBlocks,
  serializeRange,
  unwrapElement,
  wrapSelection,
} from './html-editor.selection';
import {
  boundingBox,
  cellsInRange,
  createTable,
  deleteColumns,
  deleteRows,
  insertColumn,
  insertRow,
  mapTable,
  mergeCells,
  splitCell,
} from './html-editor.table';
import {
  BLOCK_TAGS,
  TextStats,
  formatBytes,
  formatHtml,
  hasContent,
  htmlToText,
  nextId,
  nodeText,
  parseHtml,
  textStats,
  textToHtml,
  toEditorHtml,
} from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';
import { PluralPipe } from '@epogram/bdl';

type ColorKind = 'color' | 'highlight';

interface ToolbarButton {
  readonly command: string;
  readonly label: string;
  readonly icon?: string;
  readonly text?: string;
  readonly short?: string;
  readonly dividerBefore?: boolean;
}

/** O que "Copiar formatação" guarda do trecho de origem: só o que foi aplicado nele, não o herdado. */
interface CopiedFormat {
  readonly bold: boolean;
  readonly italic: boolean;
  readonly underline: boolean;
  readonly strike: boolean;
  readonly sup: boolean;
  readonly sub: boolean;
  readonly code: boolean;
  readonly fontFamily: string;
  readonly fontSize: string;
  readonly color: string;
  readonly background: string;
}

const BLOCK_STYLE_SELECTOR = 'p,h1,h2,h3,h4,h5,h6,pre,blockquote,div,address';

const BLOCK_SAMPLE: Record<string, string> = {
  h1: 'font-size: 22px; font-weight: 700;',
  h2: 'font-size: 20px; font-weight: 700;',
  h3: 'font-size: 18px; font-weight: 700;',
  h4: 'font-size: 16px; font-weight: 700;',
  h5: 'font-size: 14px; font-weight: 700;',
  h6: 'font-size: 13px; font-weight: 700;',
  pre: 'font-family: monospace;',
  blockquote: 'font-style: italic;',
};

/** Pinta HTML já limpo pelo editor (a prévia). O sanitizador do Angular apagaria os estilos que a prévia mostra. */
@Directive({ selector: '[bdlHeHtml]' })
export class HtmlEditorRawHtml {
  readonly bdlHeHtml = input('');
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => {
      this.el.nativeElement.innerHTML = sanitizeEditorHtml(this.bdlHeHtml());
    });
  }
}

/**
 * Editor HTML — criar, ver e modificar HTML num editor visual.
 *
 * Primeira linha: menus (Editar, Inserir, Exibir, Formatar, Tabela, Ferramentas), desfazer/refazer, Visualizar,
 * código-fonte e, com `showSave`, o Salvar. Segunda: estilo do parágrafo, negrito…subscrito, fonte, tamanho,
 * cores, copiar formatação, alinhamento, listas, espaçamento, recuo e "mais". Terceira: inserir (link, imagem,
 * arquivo, tabela, vídeo, mídia, Ω, emoji, elemento HTML), ortografia e tela cheia. Com o cursor numa tabela,
 * aparece a barra da tabela. No rodapé, palavras e caracteres.
 *
 * O valor é HTML (string). Funciona com `[value]`/`(valueChange)` e com Reactive Forms (`formControlName`).
 * Entra limpo (`sanitizeEditorHtml`) e sai limpo e indentado; texto puro entra como parágrafos.
 *
 * @example
 * ```html
 * <bdl-html-editor [value]="html" (valueChange)="html = $event" height="600px" />
 * ```
 */
@Component({
  selector: 'bdl-html-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    PluralPipe,
    TranslateModule,
    Button,
    EmojiPicker,
    HtmlEditorMenu,
    HtmlEditorDialog,
    HtmlEditorCode,
    HtmlEditorFindBar,
    HtmlEditorLinkDialog,
    HtmlEditorImageDialog,
    HtmlEditorMediaDialog,
    HtmlEditorTableDialog,
    HtmlEditorCellDialog,
    HtmlEditorCharsDialog,
    HtmlEditorElementDialog,
    HtmlEditorRawHtml,
  ],
  templateUrl: './html-editor.component.html',
  styleUrl: './html-editor.component.scss',
  host: {
    class: 'bdl-html-editor-host',
    '(document:selectionchange)': 'onSelectionChange()',
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
    '(document:fullscreenchange)': 'onFullscreenChange()',
  },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BdlHtmlEditor), multi: true }],
})
export class BdlHtmlEditor implements ControlValueAccessor {
  /** HTML inicial. Mudar depois recarrega o editor (a não ser que seja o valor que ele mesmo emitiu). */
  readonly value = input('');
  readonly placeholder = input(tr('editor.writeHere'));
  readonly ariaLabel = input(tr('editor.textEditor'));
  /** Altura do editor inteiro (barras + texto). `100%` preenche o contêiner. */
  readonly height = input('520px');
  /** Mostra o Salvar (com Salvar e continuar e Descartar no menu da seta). */
  readonly showSave = input(false, { transform: booleanAttribute });
  readonly saveLabel = input(tr('editor.save'));
  readonly uploadFile = input<HtmlEditorUploadFn | null>(null);
  /** Sem `uploadFile`, o maior arquivo que pode ser embutido no HTML. */
  readonly maxInlineFileSize = input(1024 * 1024);

  readonly valueChange = output<string>();
  readonly saveRequest = output<HtmlEditorSaveMode>();
  readonly discardRequest = output<void>();

  // ── Dados fixos do template ──
  protected readonly menubar = [
    { id: 'menu-edit', label: tr('editor.edit') },
    { id: 'menu-insert', label: tr('editor.insert') },
    { id: 'menu-view', label: tr('editor.view') },
    { id: 'menu-format', label: tr('editor.format') },
    { id: 'menu-table', label: tr('editor.table') },
    { id: 'menu-tools', label: tr('editor.tools') },
  ] as const;
  protected readonly inlineButtons: readonly ToolbarButton[] = [
    { command: 'bold', icon: 'format_bold', label: tr('editor.boldCtrlB') },
    { command: 'italic', icon: 'format_italic', label: tr('editor.italicCtrlI') },
    { command: 'underline', icon: 'format_underlined', label: tr('editor.underlineCtrlU') },
    { command: 'strike', icon: 'format_strikethrough', label: tr('editor.strikethrough') },
    { command: 'sup', icon: 'superscript', label: tr('editor.superscript') },
    { command: 'sub', icon: 'subscript', label: tr('editor.subscript') },
  ];
  protected readonly alignButtons: readonly ToolbarButton[] = [
    { command: 'align-left', icon: 'format_align_left', label: tr('editor.alignLeft') },
    { command: 'align-center', icon: 'format_align_center', label: tr('editor.center') },
    { command: 'align-right', icon: 'format_align_right', label: tr('editor.alignRight') },
    { command: 'align-justify', icon: 'format_align_justify', label: tr('editor.justify') },
  ];
  protected readonly insertButtons: readonly ToolbarButton[] = [
    { command: 'link', icon: 'link', label: tr('editor.insertLinkCtrlK') },
    { command: 'image', icon: 'image', label: tr('editor.insertImage') },
    { command: 'file', icon: 'upload', label: tr('editor.insertFile'), dividerBefore: true },
    { command: 'table', label: tr('editor.insertTable') },
    { command: 'video', icon: 'smart_display', label: tr('editor.insertVideo') },
    { command: 'media', icon: 'perm_media', label: tr('editor.insertMediaAudioVideoOrEmbed') },
    { command: 'chars', text: 'Ω', label: tr('editor.insertSpecialCharacter') },
    { command: 'emoji', label: tr('editor.insertEmoji') },
    { command: 'html', icon: 'code', label: tr('editor.insertHtmlElement') },
    { command: 'spellcheck', icon: 'spellcheck', label: tr('editor.spellCheck'), dividerBefore: true },
    { command: 'fullscreen', icon: 'fullscreen', label: tr('editor.fullScreen'), dividerBefore: true },
  ];
  protected readonly tableButtons: readonly ToolbarButton[] = [
    { command: 'table-props', icon: 'table_chart', label: tr('editor.tablePropertiesBordersBackgroundAndWidth'), short: tr('editor.table2') },
    { command: 'cell-props', icon: 'border_all', label: tr('editor.cellPropertiesBackgroundSizeAndAlignment'), short: tr('editor.cell') },
    { command: 'row-above', icon: 'add_row_above', label: tr('editor.insertRowAbove'), short: tr('editor.rowAbove'), dividerBefore: true },
    { command: 'row-below', icon: 'add_row_below', label: tr('editor.insertRowBelow'), short: tr('editor.rowBelow') },
    { command: 'row-delete', icon: 'delete', label: tr('editor.deleteRow'), short: tr('editor.deleteRow') },
    { command: 'col-left', icon: 'add_column_left', label: tr('editor.insertColumnLeft'), short: tr('editor.columnLeft'), dividerBefore: true },
    { command: 'col-right', icon: 'add_column_right', label: tr('editor.insertColumnRight'), short: tr('editor.columnRight') },
    { command: 'col-delete', icon: 'delete', label: tr('editor.deleteColumn'), short: tr('editor.deleteColumn') },
    { command: 'merge', icon: 'cell_merge', label: tr('editor.mergeCellsSelectMoreThanOne'), short: tr('editor.merge'), dividerBefore: true },
    { command: 'split', icon: 'call_split', label: tr('editor.splitMergedCell'), short: tr('editor.split') },
    { command: 'table-delete', icon: 'delete', label: tr('editor.deleteTable'), short: tr('editor.deleteTable'), dividerBefore: true },
  ];
  protected readonly colorKinds = [
    { id: 'color' as ColorKind, label: tr('editor.textColor') },
    { id: 'highlight' as ColorKind, label: tr('editor.textBackgroundColor') },
  ];
  protected readonly listKinds = [
    { id: 'ul', label: tr('editor.bulletedList'), icon: 'format_list_bulleted' },
    { id: 'ol', label: tr('editor.numberedList'), icon: 'format_list_numbered' },
  ] as const;
  protected readonly palette = PALETTE;
  protected readonly gridRows = [1, 2, 3, 4, 5, 6, 7, 8];
  protected readonly gridCols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  protected readonly placeholderId = nextId('bdl-he-placeholder');
  protected readonly lineHeightId = nextId('bdl-he-line-height');

  // ── Estado ──
  protected readonly history = new EditorHistory();
  protected readonly openPopup = signal<string | null>(null);
  protected readonly dialog = signal<HeDialog | null>(null);
  protected readonly state = signal<HeFormatState>(EMPTY_FORMAT_STATE);
  protected readonly sourceMode = signal(false);
  protected readonly source = signal('');
  protected readonly showToolbar = signal(true);
  protected readonly showStatusbar = signal(true);
  protected readonly showBlocks = signal(false);
  protected readonly spellcheck = signal(true);
  protected readonly pasteAsText = signal(false);
  protected readonly isFullscreen = signal(false);
  protected readonly findOpen = signal(false);
  protected readonly painter = signal<CopiedFormat | null>(null);
  protected readonly isEmpty = signal(true);
  protected readonly stats = signal<TextStats>({ words: 0, chars: 0 });
  protected readonly textColor = signal(DEFAULT_TEXT_COLOR);
  protected readonly highlightColor = signal(DEFAULT_HIGHLIGHT_COLOR);
  protected readonly notice = signal<{ text: string; tone: 'info' | 'error' } | null>(null);
  protected readonly announcement = signal('');
  protected readonly gridHover = signal({ rows: 1, cols: 1 });
  protected readonly previewHtml = signal('');
  protected readonly countDetail = signal({ words: 0, chars: 0, charsNoSpaces: 0, paragraphs: 0 });
  protected internalDrag = false;

  protected readonly blockLabel = computed(
    () => BLOCK_STYLES.find((s) => s.value === this.state().block)?.label ?? tr('editor.paragraph'),
  );

  // Não-obrigatórias: o `selectionchange` do documento pode chegar antes do primeiro render.
  private readonly rootRef = viewChild<ElementRef<HTMLDivElement>>('root');
  private readonly contentRef = viewChild<ElementRef<HTMLDivElement>>('content');
  private readonly fileInputRef = viewChild<ElementRef<HTMLInputElement>>('fileInput');
  protected readonly contentElement = computed(() => this.contentRef()?.nativeElement ?? null);

  private readonly injector = inject(Injector);
  private savedRange: Range | null = null;
  private popupTrigger: HTMLElement | null = null;
  private selectedImage: HTMLImageElement | null = null;
  private dialogTarget: {
    anchor?: HTMLAnchorElement;
    image?: HTMLImageElement;
    table?: HTMLTableElement;
    cells?: HTMLTableCellElement[];
  } = {};
  private lastValue: string | null = null;
  private initialHtml = '';
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabled = signal(false);
  private emitTimer: ReturnType<typeof setTimeout> | null = null;
  private noticeTimer: ReturnType<typeof setTimeout> | null = null;
  private stateFrame = 0;

  constructor() {
    afterNextRender(() => {
      try {
        // Enter cria <p>, e não <div>.
        this.doc.execCommand('defaultParagraphSeparator', false, 'p');
      } catch {
        // Navegador sem o comando: o Enter cria <div>, que também é bloco.
      }
    });
    afterRenderEffect(() => {
      const incoming = this.cvaValue() ?? this.value();
      untracked(() => {
        if (incoming !== this.lastValue) this.load(incoming);
      });
    });
    // Barras com UMA parada de Tab cada (setas andam dentro): refeito quando uma barra aparece ou some.
    afterRenderEffect(() => {
      this.showToolbar();
      this.sourceMode();
      this.state().inTable;
      this.showSave();
      untracked(() => this.initRoving());
    });
    inject(DestroyRef).onDestroy(() => {
      if (this.emitTimer) clearTimeout(this.emitTimer);
      if (this.noticeTimer) clearTimeout(this.noticeTimer);
      cancelAnimationFrame(this.stateFrame);
      const root = this.rootEl;
      if (root.ownerDocument.fullscreenElement === root) void root.ownerDocument.exitFullscreen();
    });
  }

  private get doc(): Document {
    return this.content.ownerDocument;
  }

  private get content(): HTMLDivElement {
    return this.contentRef()!.nativeElement;
  }

  private get rootEl(): HTMLDivElement {
    return this.rootRef()!.nativeElement;
  }

  // ── API pública ──

  /** O HTML atual, limpo e indentado (vazio quando não há texto nem mídia). */
  currentHtml(): string {
    if (this.sourceMode()) {
      const clean = sanitizeEditorHtml(this.source());
      return hasContent(parseHtml(clean)) ? formatHtml(clean) : '';
    }
    return this.serialize();
  }

  /** Houve mudança desde que o valor foi carregado? */
  isDirty(): boolean {
    return this.currentHtml() !== this.initialHtml;
  }

  focus(): void {
    if (this.sourceMode()) {
      this.rootEl.querySelector<HTMLTextAreaElement>('.bdl-he-body__code textarea')?.focus();
      return;
    }
    this.restoreSelection();
  }

  // ── ControlValueAccessor ──
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;
  writeValue(value: string | null): void {
    this.cvaValue.set(value ?? '');
  }
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
    this.content.contentEditable = isDisabled ? 'false' : 'true';
  }
  protected markTouched(): void {
    this.onTouched();
  }

  // ── Carregar e serializar ──

  private load(raw: string): void {
    const el = this.content;
    const html = sanitizeEditorHtml(toEditorHtml(raw));
    el.innerHTML = html.trim() ? html : '<p><br></p>';
    this.lastValue = raw;
    this.selectedImage = null;
    this.savedRange = null;
    this.history.reset({ html: el.innerHTML, selection: null });
    this.initialHtml = this.serialize();
    if (this.sourceMode()) this.source.set(this.initialHtml);
    this.refreshMeta();
  }

  private serialize(): string {
    const clone = this.content.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.bdl-he-is-selected').forEach((n) => n.classList.remove('bdl-he-is-selected'));
    const walker = clone.ownerDocument.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node as Text;
      if (text.data.includes('​')) text.data = text.data.replace(/​/g, '');
    }
    clone.querySelectorAll('span, font').forEach((n) => {
      if (!n.textContent && !n.querySelector('img,br,video,audio,iframe')) n.remove();
      else if (!n.attributes.length) unwrapElement(n);
    });
    const body = parseHtml(sanitizeEditorHtml(clone.innerHTML));
    if (!hasContent(body)) return '';
    // O parágrafo vazio que o editor deixa no fim (para continuar escrevendo depois de uma tabela) não é conteúdo.
    while (body.lastElementChild?.localName === 'p' && !hasContent(body.lastElementChild)) {
      body.lastElementChild.remove();
    }
    return formatHtml(body.innerHTML);
  }

  // ── Histórico ──

  protected record(typing = false): void {
    const el = this.content;
    this.history.record({ html: el.innerHTML, selection: serializeRange(el, currentRange(el)) }, typing);
    this.refreshMeta();
    this.scheduleEmit();
    this.scheduleState();
  }

  private undo(): void {
    if (this.sourceMode()) return;
    const snapshot = this.history.undo();
    if (snapshot) this.applySnapshot(snapshot);
  }

  private redo(): void {
    if (this.sourceMode()) return;
    const snapshot = this.history.redo();
    if (snapshot) this.applySnapshot(snapshot);
  }

  private applySnapshot(snapshot: Snapshot): void {
    const el = this.content;
    el.innerHTML = snapshot.html;
    el.querySelectorAll('.bdl-he-is-selected').forEach((n) => n.classList.remove('bdl-he-is-selected'));
    this.selectedImage = null;
    el.focus({ preventScroll: true });
    const range = deserializeRange(el, snapshot.selection) ?? caretAtEnd(el);
    selectRange(range);
    this.savedRange = range.cloneRange();
    this.refreshMeta();
    this.scheduleEmit();
    this.scheduleState();
  }

  private refreshMeta(): void {
    const el = this.content;
    this.isEmpty.set(!hasContent(el));
    this.stats.set(textStats(nodeText(el)));
  }

  private scheduleEmit(): void {
    if (this.emitTimer) clearTimeout(this.emitTimer);
    this.emitTimer = setTimeout(() => {
      this.emitTimer = null;
      this.emitNow();
    }, 250);
  }

  private emitNow(): void {
    const html = this.currentHtml();
    this.lastValue = html;
    this.valueChange.emit(html);
    this.onChange(html);
  }

  // ── Seleção ──

  /** Foco no texto e a seleção de antes de o foco sair (para a barra, um menu, uma janela). */
  private restoreSelection(): Range {
    const el = this.content;
    // A seleção viva no texto vale mais que a guardada (o `selectionchange` chega depois do `mouseup`). A guardada
    // só entra quando o foco saiu do texto — para um campo de janela, por exemplo. Lida ANTES do `focus()`: focar
    // o texto com a seleção fora dele põe o cursor no começo.
    const live = currentRange(el);
    const saved =
      this.savedRange && isInside(el, this.savedRange.startContainer) && isInside(el, this.savedRange.endContainer)
        ? this.savedRange
        : null;
    el.focus({ preventScroll: true });
    const target = live ?? saved;
    const now = currentRange(el);
    if (target && (!now || !this.sameRange(now, target))) selectRange(target);
    if (!currentRange(el)) selectRange(caretAtEnd(el));
    return currentRange(el) ?? caretAtEnd(el);
  }

  private sameRange(a: Range, b: Range): boolean {
    return (
      a.startContainer === b.startContainer &&
      a.startOffset === b.startOffset &&
      a.endContainer === b.endContainer &&
      a.endOffset === b.endOffset
    );
  }

  protected onSelectionChange(): void {
    const el = this.contentRef()?.nativeElement;
    if (!el) return;
    const range = currentRange(el);
    if (!range) return;
    this.savedRange = range.cloneRange();
    this.history.updateSelection(serializeRange(el, range));
    this.scheduleState();
  }

  private scheduleState(): void {
    cancelAnimationFrame(this.stateFrame);
    this.stateFrame = requestAnimationFrame(() => this.updateState());
  }

  /** Os elementos em linha entre o cursor e o bloco dele (onde mora a formatação aplicada). */
  private inlineChain(from: Element): HTMLElement[] {
    const chain: HTMLElement[] = [];
    let el: Element | null = from;
    while (el && el !== this.content && !el.matches(TEXT_BLOCK_SELECTOR)) {
      chain.push(el as HTMLElement);
      el = el.parentElement;
    }
    return chain;
  }

  private updateState(): void {
    if (this.sourceMode()) return;
    const el = this.content;
    const range = currentRange(el) ?? this.savedRange;
    if (!range || !isInside(el, range.startContainer)) return;
    const start = range.startContainer;
    const anchor = elementOf(start) ?? el;
    const chain = this.inlineChain(anchor);
    const has = (selector: string): boolean => !!closestIn(el, start, selector);
    const styled = (test: (s: CSSStyleDeclaration) => boolean): boolean => chain.some((n) => test(n.style));
    const block = closestIn<HTMLElement>(el, start, BLOCK_STYLE_SELECTOR);
    const textBlock = closestIn<HTMLElement>(el, start, TEXT_BLOCK_SELECTOR);
    const view = this.doc.defaultView;
    const computedAnchor = view?.getComputedStyle(anchor);
    const align = view?.getComputedStyle(textBlock ?? el).textAlign ?? 'left';
    const cells = this.selectedCells(range);
    const cell = cells[0];
    const listTag = closestIn<HTMLElement>(el, start, 'li')?.parentElement?.localName;
    const decoration = (s: CSSStyleDeclaration): string => `${s.textDecoration} ${s.textDecorationLine}`;
    this.state.set({
      bold: has('b,strong') || styled((s) => s.fontWeight === 'bold' || Number(s.fontWeight) >= 600),
      italic: has('i,em') || styled((s) => s.fontStyle === 'italic'),
      underline: has('u') || styled((s) => decoration(s).includes('underline')),
      strike: has('s,strike,del') || styled((s) => decoration(s).includes('line-through')),
      sup: has('sup'),
      sub: has('sub'),
      code: has('code'),
      block: block?.localName ?? 'p',
      align: align === 'center' ? 'center' : align === 'right' || align === 'end' ? 'right' : align === 'justify' ? 'justify' : 'left',
      ul: listTag === 'ul',
      ol: listTag === 'ol',
      fontLabel: this.fontLabel(chain),
      fontSize: String(Math.round(parseFloat(computedAnchor?.fontSize ?? '16') || 16)),
      lineHeight: textBlock?.style.lineHeight ?? '',
      spaceBefore: !!textBlock?.style.marginTop,
      spaceAfter: !!textBlock?.style.marginBottom,
      inLink: has('a'),
      inTable: !!cell,
      canMerge: cells.length > 1,
      canSplit: !!cell && (cell.rowSpan > 1 || cell.colSpan > 1),
    });
  }

  private fontLabel(chain: readonly HTMLElement[]): string {
    const explicit = chain.find((n) => n.style.fontFamily || (n.localName === 'font' && n.getAttribute('face')));
    if (!explicit) return tr('editor.default');
    const family = explicit.style.fontFamily || explicit.getAttribute('face') || '';
    const first = (value: string): string => value.split(',')[0].replace(/['"]/g, '').trim().toLowerCase();
    return FONTS.find((f) => f.value && first(f.value) === first(family))?.label ?? family.split(',')[0].replace(/['"]/g, '');
  }

  private selectedCells(range: Range | null = currentRange(this.content) ?? this.savedRange): HTMLTableCellElement[] {
    if (!range) return [];
    const el = this.content;
    const from = closestIn<HTMLTableCellElement>(el, range.startContainer, 'td,th');
    if (!from) return [];
    const to = closestIn<HTMLTableCellElement>(el, range.endContainer, 'td,th');
    const table = from.closest('table');
    if (!to || !table || to.closest('table') !== table) return [from];
    return cellsInRange(table, from, to);
  }

  // ── Estado dos botões ──

  protected isPressed(command: string): boolean {
    const s = this.state();
    switch (command) {
      case 'bold':
      case 'italic':
      case 'underline':
      case 'strike':
      case 'sup':
      case 'sub':
        return s[command];
      case 'align-left':
      case 'align-center':
      case 'align-right':
      case 'align-justify':
        return s.align === command.slice(6);
      case 'spellcheck':
        return this.spellcheck();
      case 'fullscreen':
        return this.isFullscreen();
      default:
        return false;
    }
  }

  protected isToggle(command: string): boolean {
    return command === 'spellcheck' || command === 'fullscreen';
  }

  protected lastColor(kind: ColorKind): string {
    return kind === 'color' ? this.textColor() : this.highlightColor();
  }

  protected colorName(kind: ColorKind): string {
    const color = this.lastColor(kind);
    return PALETTE.find((s) => s.color === color)?.name ?? color;
  }

  // ── Menus ──

  private formatSubmenu(s: HeFormatState): HeMenuItem[] {
    return [
      ...FORMAT_PRESETS.map((p) => ({ id: `format:${p.id}`, label: p.label })),
      { id: 'bold', label: tr('editor.bold'), checked: s.bold, separatorBefore: true },
      { id: 'italic', label: tr('editor.italic'), checked: s.italic },
      { id: 'underline', label: tr('editor.underline'), checked: s.underline },
      { id: 'strike', label: tr('editor.strikethrough'), checked: s.strike },
      { id: 'sup', label: tr('editor.superscript'), checked: s.sup },
      { id: 'sub', label: tr('editor.subscript'), checked: s.sub },
      { id: 'code', label: tr('editor.code'), checked: s.code },
      { id: 'block:p', label: tr('editor.paragraph'), separatorBefore: true },
      { id: 'block:blockquote', label: tr('editor.quote') },
      { id: 'block:pre', label: tr('editor.preformatted') },
      { id: 'block:div', label: 'Div' },
    ];
  }

  protected readonly blockItems = computed<HeMenuItem[]>(() =>
    BLOCK_STYLES.map((s) => ({
      id: `block:${s.value}`,
      label: s.label,
      checked: this.state().block === s.value,
      radio: true,
      sampleStyle: BLOCK_SAMPLE[s.value],
    })),
  );

  protected readonly fontItems = computed<HeMenuItem[]>(() =>
    FONTS.map((f) => ({
      id: `font:${f.value}`,
      label: f.label,
      checked: this.state().fontLabel === f.label,
      radio: true,
      sampleStyle: f.value ? `font-family: ${f.value};` : undefined,
    })),
  );

  protected readonly sizeItems = computed<HeMenuItem[]>(() =>
    FONT_SIZES.map((n) => ({ id: `size:${n}`, label: `${n} px`, checked: this.state().fontSize === String(n), radio: true })),
  );

  protected readonly bulletItems = computed<HeMenuItem[]>(() =>
    BULLET_STYLES.map((b) => ({ id: `ul-style:${b.value}`, label: b.label, sampleStyle: `display: list-item; list-style: ${b.value} inside;` })),
  );

  protected readonly numberItems = computed<HeMenuItem[]>(() =>
    NUMBER_STYLES.map((n) => ({ id: `ol-style:${n.value}`, label: n.label })),
  );

  protected readonly spacingItems = computed<HeMenuItem[]>(() => {
    const s = this.state();
    return [
      ...LINE_HEIGHTS.map((l) => ({ id: `line-height:${l.value}`, label: l.label, checked: s.lineHeight === l.value, radio: true })),
      { id: 'line-height:', label: tr('editor.textDefault'), checked: !s.lineHeight, radio: true },
      { id: 'line-height-custom', label: tr('editor.custom'), icon: 'tune' },
      { id: 'space-before', label: tr('editor.spaceBeforeParagraph'), checked: s.spaceBefore, separatorBefore: true },
      { id: 'space-after', label: tr('editor.spaceAfterParagraph'), checked: s.spaceAfter },
    ];
  });

  protected readonly moreItems = computed<HeMenuItem[]>(() => {
    const s = this.state();
    return [
      {
        id: 'sub-headings',
        label: tr('editor.headings'),
        icon: 'title',
        children: HEADINGS.map((h) => ({
          id: `block:${h.value}`,
          label: h.label,
          checked: s.block === h.value,
          radio: true,
          sampleStyle: BLOCK_SAMPLE[h.value],
        })),
      },
      { id: 'sub-formats', label: tr('editor.formats'), icon: 'text_fields', children: this.formatSubmenu(s) },
      { id: 'remove-format', label: tr('editor.clearFormatting'), icon: 'format_clear', separatorBefore: true },
      { id: 'hr', label: tr('editor.horizontalLine'), icon: 'horizontal_rule' },
      { id: 'quote', label: tr('editor.quote'), icon: 'format_quote', checked: s.block === 'blockquote' },
      { id: 'code', label: tr('editor.inlineCode'), icon: 'code', checked: s.code },
      { id: 'code-view', label: tr('editor.viewSourceCode'), icon: 'data_object', separatorBefore: true },
      { id: 'find', label: tr('editor.findAndReplace'), icon: 'find_replace', shortcut: 'Ctrl+F' },
      { id: 'show-blocks', label: tr('editor.invisibleElements'), icon: 'view_agenda', checked: this.showBlocks() },
    ];
  });

  protected readonly saveItems = computed<HeMenuItem[]>(() => [
    { id: 'save', label: tr('bdl.editor.saveAndClose', { label: this.saveLabel() }), icon: 'save' },
    { id: 'save-stay', label: tr('bdl.editor.saveAndStay', { label: this.saveLabel() }), icon: 'edit_note' },
    { id: 'discard', label: tr('editor.discardChanges'), icon: 'delete', separatorBefore: true },
  ]);

  protected readonly menuItems = computed<Record<string, readonly HeMenuItem[]>>(() => {
    const s = this.state();
    const src = this.sourceMode();
    const noTable = !s.inTable || src;
    const colors = (kind: ColorKind, from: number, to: number): HeMenuItem[] => [
      ...PALETTE.slice(from, to).map((c) => ({ id: `${kind}:${c.color}`, label: c.name, swatch: c.color })),
      { id: `${kind}:`, label: tr('editor.noColor'), icon: 'format_color_reset', separatorBefore: true },
    ];
    return {
      'menu-edit': [
        { id: 'undo', label: tr('editor.undo'), icon: 'undo', shortcut: 'Ctrl+Z', disabled: !this.history.canUndo() || src },
        { id: 'redo', label: tr('editor.redo'), icon: 'redo', shortcut: 'Ctrl+Y', disabled: !this.history.canRedo() || src },
        { id: 'cut', label: tr('editor.cut'), icon: 'content_cut', shortcut: 'Ctrl+X', separatorBefore: true, disabled: src },
        { id: 'copy', label: tr('editor.copy'), icon: 'content_copy', shortcut: 'Ctrl+C', disabled: src },
        { id: 'paste', label: tr('editor.paste'), icon: 'content_paste', shortcut: 'Ctrl+V', disabled: src },
        { id: 'paste-plain', label: tr('editor.pasteAsText'), icon: 'content_paste', shortcut: 'Ctrl+Shift+V', disabled: src },
        { id: 'select-all', label: tr('editor.selectAll'), icon: 'select_all', shortcut: 'Ctrl+A', separatorBefore: true, disabled: src },
        { id: 'find', label: tr('editor.findAndReplace'), icon: 'find_replace', shortcut: 'Ctrl+F', separatorBefore: true, disabled: src },
      ],
      'menu-insert': [
        { id: 'image', label: tr('editor.image'), icon: 'image', disabled: src },
        { id: 'link', label: tr('editor.link'), icon: 'link', shortcut: 'Ctrl+K', disabled: src },
        { id: 'table-dialog', label: tr('editor.table2'), icon: 'table', disabled: src },
        { id: 'video', label: tr('editor.video'), icon: 'smart_display', disabled: src },
        { id: 'media', label: tr('editor.media'), icon: 'perm_media', disabled: src },
        { id: 'file', label: tr('editor.file'), icon: 'upload', disabled: src },
        { id: 'chars', label: tr('editor.specialCharacter'), icon: 'tag', separatorBefore: true, disabled: src },
        { id: 'emoji-dialog', label: tr('editor.emoji'), icon: 'sentiment_satisfied', disabled: src },
        { id: 'html', label: tr('editor.htmlElement'), icon: 'code', disabled: src },
        { id: 'hr', label: tr('editor.horizontalLine'), icon: 'horizontal_rule', separatorBefore: true, disabled: src },
        { id: 'quote', label: tr('editor.quote'), icon: 'format_quote', disabled: src },
      ],
      'menu-view': [
        { id: 'preview', label: tr('editor.previewDocument'), icon: 'visibility' },
        { id: 'source', label: tr('editor.sourceCodeEdit'), icon: 'code_xml', checked: src },
        { id: 'code-view', label: tr('editor.viewSourceCode'), icon: 'data_object' },
        { id: 'fullscreen', label: tr('editor.fullScreen'), icon: 'fullscreen', checked: this.isFullscreen(), separatorBefore: true },
        { id: 'toggle-toolbar', label: tr('editor.toolbars'), checked: this.showToolbar(), separatorBefore: true },
        { id: 'toggle-statusbar', label: tr('editor.statusBar'), checked: this.showStatusbar() },
        { id: 'show-blocks', label: tr('editor.invisibleElements'), checked: this.showBlocks() },
      ],
      'menu-format': [
        { id: 'bold', label: tr('editor.bold'), icon: 'format_bold', shortcut: 'Ctrl+B', checked: s.bold, disabled: src },
        { id: 'italic', label: tr('editor.italic'), icon: 'format_italic', shortcut: 'Ctrl+I', checked: s.italic, disabled: src },
        { id: 'underline', label: tr('editor.underline'), icon: 'format_underlined', shortcut: 'Ctrl+U', checked: s.underline, disabled: src },
        { id: 'strike', label: tr('editor.strikethrough'), icon: 'format_strikethrough', checked: s.strike, disabled: src },
        { id: 'sup', label: tr('editor.superscript'), icon: 'superscript', checked: s.sup, disabled: src },
        { id: 'sub', label: tr('editor.subscript'), icon: 'subscript', checked: s.sub, disabled: src },
        { id: 'code', label: tr('editor.code'), icon: 'code', checked: s.code, disabled: src },
        { id: 'sub-blocks', label: tr('editor.styles'), icon: 'text_fields', separatorBefore: true, disabled: src, children: this.blockItems() },
        { id: 'sub-formats', label: tr('editor.formats'), icon: 'format_shapes', disabled: src, children: this.formatSubmenu(s) },
        { id: 'sub-fonts', label: tr('editor.fonts'), icon: 'font_download', disabled: src, children: this.fontItems() },
        { id: 'sub-sizes', label: tr('editor.sizes'), icon: 'format_size', disabled: src, children: this.sizeItems() },
        { id: 'sub-colors', label: tr('editor.textColor'), icon: 'format_color_text', disabled: src, children: colors('color', 0, 24) },
        { id: 'sub-highlights', label: tr('editor.backgroundColor'), icon: 'ink_highlighter', disabled: src, children: colors('highlight', 24, 40) },
        {
          id: 'sub-align',
          label: tr('editor.alignment'),
          icon: 'format_align_left',
          separatorBefore: true,
          disabled: src,
          children: this.alignButtons.map((b) => ({ id: b.command, label: b.label, icon: b.icon, checked: this.isPressed(b.command), radio: true })),
        },
        {
          id: 'sub-lists',
          label: tr('editor.lists'),
          icon: 'format_list_bulleted',
          disabled: src,
          children: [
            { id: 'ul', label: tr('editor.bulletedList'), checked: s.ul },
            { id: 'ol', label: tr('editor.numberedList'), checked: s.ol },
            ...BULLET_STYLES.map((b, i) => ({ id: `ul-style:${b.value}`, label: tr('bdl.editor.bulletStyle', { style: b.label.toLowerCase() }), separatorBefore: i === 0 })),
            ...NUMBER_STYLES.map((n, i) => ({ id: `ol-style:${n.value}`, label: tr('editor.numbering', { style: n.label }), separatorBefore: i === 0 })),
          ],
        },
        {
          id: 'sub-indent',
          label: tr('editor.indent'),
          icon: 'format_indent_increase',
          disabled: src,
          children: [
            { id: 'indent', label: tr('editor.increaseIndent'), icon: 'format_indent_increase' },
            { id: 'outdent', label: tr('editor.decreaseIndent'), icon: 'format_indent_decrease' },
          ],
        },
        { id: 'sub-spacing', label: tr('editor.spacing'), icon: 'format_line_spacing', disabled: src, children: this.spacingItems() },
        { id: 'remove-format', label: tr('editor.clearFormatting'), icon: 'format_clear', separatorBefore: true, disabled: src },
        { id: 'painter', label: tr('editor.copyFormatting'), icon: 'format_paint', checked: !!this.painter(), disabled: src },
      ],
      'menu-table': [
        { id: 'table-dialog', label: tr('editor.insertTable2'), icon: 'table', disabled: src },
        { id: 'table-props', label: tr('editor.tableProperties'), icon: 'table_chart', separatorBefore: true, disabled: noTable },
        { id: 'cell-props', label: tr('editor.cellProperties'), icon: 'border_all', disabled: noTable },
        { id: 'row-above', label: tr('editor.insertRowAbove'), icon: 'add_row_above', separatorBefore: true, disabled: noTable },
        { id: 'row-below', label: tr('editor.insertRowBelow'), icon: 'add_row_below', disabled: noTable },
        { id: 'row-delete', label: tr('editor.deleteRow'), icon: 'delete', disabled: noTable },
        { id: 'col-left', label: tr('editor.insertColumnLeft'), icon: 'add_column_left', separatorBefore: true, disabled: noTable },
        { id: 'col-right', label: tr('editor.insertColumnRight'), icon: 'add_column_right', disabled: noTable },
        { id: 'col-delete', label: tr('editor.deleteColumn'), icon: 'delete', disabled: noTable },
        { id: 'merge', label: tr('editor.mergeCells'), icon: 'cell_merge', separatorBefore: true, disabled: noTable || !s.canMerge },
        { id: 'split', label: tr('editor.splitCell'), icon: 'call_split', disabled: noTable || !s.canSplit },
        { id: 'table-delete', label: tr('editor.deleteTable'), icon: 'delete', separatorBefore: true, disabled: noTable },
      ],
      'menu-tools': [
        { id: 'spellcheck', label: tr('editor.spellCheck'), icon: 'spellcheck', checked: this.spellcheck() },
        { id: 'source', label: tr('editor.sourceCode'), icon: 'code_xml', checked: src },
        { id: 'chars', label: tr('editor.specialCharacters'), icon: 'tag', disabled: src },
        { id: 'emoji-dialog', label: tr('editor.emojis'), icon: 'sentiment_satisfied', disabled: src },
        { id: 'word-count', label: tr('editor.wordCount'), icon: 'counter_1' },
        { id: 'paste-as-text', label: tr('editor.alwaysPasteAsText'), checked: this.pasteAsText(), separatorBefore: true },
        { id: 'clear-styles', label: tr('editor.clearDocumentStyles'), icon: 'format_clear', disabled: src },
      ],
    };
  });

  // ── Popups (menus, paletas, grade da tabela, emoji) ──

  protected togglePopup(id: string, trigger: HTMLElement): void {
    if (this.openPopup() === id) {
      this.closePopup(false);
      return;
    }
    this.popupTrigger = trigger;
    if (id === 'table-grid') this.gridHover.set({ rows: 1, cols: 1 });
    this.openPopup.set(id);
    if (['color', 'highlight', 'table-grid', 'emoji'].includes(id)) {
      afterNextRender(
        () => {
          const popup = this.rootEl.querySelector<HTMLElement>('.bdl-he-popup');
          if (!popup) return;
          const target =
            popup.querySelector<HTMLElement>('.bdl-he-palette__swatch, .bdl-he-grid-picker__cell[tabindex="0"]') ??
            popup.querySelector<HTMLElement>('input');
          target?.focus();
        },
        { injector: this.injector },
      );
    }
  }

  protected closePopup(returnFocus: boolean): void {
    this.openPopup.set(null);
    if (returnFocus) this.popupTrigger?.focus();
  }

  protected onDocumentPointerDown(event: PointerEvent): void {
    if (!this.openPopup()) return;
    const target = event.target as Node | null;
    if (!target) return;
    if (this.popupTrigger?.contains(target)) return;
    const el = target instanceof Element ? target : target.parentElement;
    if (el?.closest('.bdl-he-popup') && this.rootEl.contains(el)) return;
    this.closePopup(false);
  }

  protected onPopupEscape(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.closePopup(true);
  }

  protected onMenuClosed(reason: HeMenuCloseReason): void {
    const id = this.openPopup();
    if (reason === 'tab') {
      this.closePopup(false);
      return;
    }
    if ((reason === 'left' || reason === 'right') && id?.startsWith('menu-')) {
      const ids = this.menubar.map((m) => m.id as string);
      const next = ids[(ids.indexOf(id) + (reason === 'right' ? 1 : -1) + ids.length) % ids.length];
      const trigger = this.rootEl.querySelector<HTMLElement>(`[data-menu="${next}"]`);
      if (trigger) {
        trigger.focus();
        this.popupTrigger = trigger;
        this.openPopup.set(next);
        return;
      }
    }
    this.closePopup(true);
  }

  protected runMenu(item: HeMenuItem): void {
    this.closePopup(false);
    this.exec(item.id);
    afterNextRender(
      () => {
        if (this.dialog() || this.findOpen()) return;
        const active = this.doc.activeElement;
        const root = this.rootEl;
        if (!active || active === this.doc.body || !root.contains(active)) this.focus();
      },
      { injector: this.injector },
    );
  }

  protected pickColor(kind: ColorKind, color: string): void {
    this.closePopup(false);
    this.exec(`${kind}:${color}`);
  }

  protected onPaletteKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.onPopupEscape(event);
      return;
    }
    const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: PALETTE_COLUMNS, ArrowUp: -PALETTE_COLUMNS };
    const index = Number((event.target as HTMLElement).dataset['index']);
    if (!(event.key in moves) || Number.isNaN(index)) return;
    event.preventDefault();
    const next = Math.min(PALETTE.length - 1, Math.max(0, index + moves[event.key]));
    (event.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  }

  protected onGridKeydown(event: KeyboardEvent): void {
    let { rows, cols } = this.gridHover();
    switch (event.key) {
      case 'ArrowRight':
        cols = Math.min(this.gridCols.length, cols + 1);
        break;
      case 'ArrowLeft':
        cols = Math.max(1, cols - 1);
        break;
      case 'ArrowDown':
        rows = Math.min(this.gridRows.length, rows + 1);
        break;
      case 'ArrowUp':
        rows = Math.max(1, rows - 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    this.gridHover.set({ rows, cols });
    (event.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-cell="${rows}x${cols}"]`)?.focus();
  }

  // ── Barras: uma parada de Tab por barra, setas andam ──

  private barItems(bar: Element): HTMLElement[] {
    return Array.from(bar.querySelectorAll<HTMLElement>('[data-tb]')).filter(
      (item) => item.closest('.bdl-he-menubar, [role=toolbar]') === bar,
    );
  }

  private initRoving(): void {
    const root = this.rootEl;
    root.querySelectorAll('.bdl-he-menubar, [role=toolbar]').forEach((bar) => {
      const items = this.barItems(bar);
      if (!items.length) return;
      const enabled = items.filter((i) => !(i as HTMLButtonElement).disabled);
      const current = enabled.find((i) => i.getAttribute('tabindex') === '0');
      const active = current ?? enabled[0] ?? items[0];
      items.forEach((i) => i.setAttribute('tabindex', i === active ? '0' : '-1'));
    });
  }

  protected onBarFocusin(event: FocusEvent): void {
    const target = event.target as HTMLElement;
    if (!target.hasAttribute('data-tb')) return;
    const bar = target.closest('.bdl-he-menubar, [role=toolbar]');
    if (!bar) return;
    this.barItems(bar).forEach((i) => i.setAttribute('tabindex', i === target ? '0' : '-1'));
  }

  protected onBarKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;
    if (!target.hasAttribute('data-tb')) return;
    const bar = target.closest('.bdl-he-menubar, [role=toolbar]');
    if (!bar) return;
    const items = this.barItems(bar).filter((i) => !(i as HTMLButtonElement).disabled);
    const index = items.indexOf(target);
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % items.length;
        break;
      case 'ArrowLeft':
        next = (index - 1 + items.length) % items.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = items.length - 1;
        break;
      case 'ArrowDown':
        if (target.getAttribute('aria-haspopup') && target.getAttribute('aria-expanded') !== 'true') {
          event.preventDefault();
          target.click();
        }
        return;
      default:
        return;
    }
    event.preventDefault();
    items[next]?.focus();
  }

  // ── Comandos ──

  /** Todo botão e item de menu chega aqui. `nome:argumento`, como `size:18` ou `block:h2`. */
  protected exec(command: string): void {
    const sep = command.indexOf(':');
    const name = sep < 0 ? command : command.slice(0, sep);
    const arg = sep < 0 ? '' : command.slice(sep + 1);
    const editing = !this.sourceMode() && !this.disabled();
    switch (name) {
      case 'undo':
        return this.undo();
      case 'redo':
        return this.redo();
      case 'preview':
        this.previewHtml.set(this.currentHtml());
        return this.openDialog({ kind: 'preview' });
      case 'code-view':
        this.previewHtml.set(this.currentHtml());
        return this.openDialog({ kind: 'code-view' });
      case 'source':
        return this.toggleSource();
      case 'fullscreen':
        return this.toggleFullscreen();
      case 'toggle-toolbar':
        this.showToolbar.update((v) => !v);
        return;
      case 'toggle-statusbar':
        this.showStatusbar.update((v) => !v);
        return;
      case 'show-blocks':
        this.showBlocks.update((v) => !v);
        return;
      case 'spellcheck':
        this.spellcheck.update((v) => !v);
        this.announce(this.spellcheck() ? tr('editor.spellCheckOn') : tr('editor.spellCheckOff'));
        return;
      case 'paste-as-text':
        this.pasteAsText.update((v) => !v);
        this.announce(this.pasteAsText() ? tr('editor.alwaysPasteAsTextOn') : tr('editor.alwaysPasteAsTextOff'));
        return;
      case 'word-count':
        return this.openWordCount();
      case 'save':
        return this.save('close');
      case 'save-stay':
        return this.save('stay');
      case 'discard':
        if (!this.isDirty()) {
          this.discardRequest.emit();
          return;
        }
        return this.openDialog({ kind: 'discard' });
    }
    if (!editing) return;
    switch (name) {
      case 'cut':
      case 'copy':
        this.restoreSelection();
        this.native(name);
        if (name === 'cut') this.record();
        return;
      case 'paste':
        void this.pasteFromClipboard(false);
        return;
      case 'paste-plain':
        void this.pasteFromClipboard(true);
        return;
      case 'select-all': {
        const el = this.content;
        el.focus({ preventScroll: true });
        const range = this.doc.createRange();
        range.selectNodeContents(el);
        selectRange(range);
        return;
      }
      case 'find':
        this.closePopup(false);
        this.findOpen.set(true);
        return;
      case 'bold':
        return this.inlineCommand('bold');
      case 'italic':
        return this.inlineCommand('italic');
      case 'underline':
        return this.inlineCommand('underline');
      case 'strike':
        return this.inlineCommand('strikeThrough');
      case 'sup':
        return this.inlineCommand('superscript');
      case 'sub':
        return this.inlineCommand('subscript');
      case 'code':
        return this.toggleInlineTag('code');
      case 'remove-format':
        return this.removeFormat();
      case 'clear-styles':
        return this.clearAllStyles();
      case 'painter':
        return this.togglePainter();
      case 'block':
        return this.setBlock(arg || 'p');
      case 'quote':
        return this.setBlock('blockquote');
      case 'format':
        return this.applyPreset(arg);
      case 'font':
        return this.applyFont(arg);
      case 'size':
        return this.applySize(arg);
      case 'color':
      case 'highlight':
        return this.applyColor(name, arg);
      case 'align-left':
      case 'align-center':
      case 'align-right':
      case 'align-justify':
        return this.align(name.slice(6) as 'left' | 'center' | 'right' | 'justify');
      case 'ul':
      case 'ol':
        return this.toggleList(name, '', false);
      case 'ul-style':
        return this.toggleList('ul', arg, true);
      case 'ol-style':
        return this.toggleList('ol', arg, true);
      case 'indent':
        return this.indent(1);
      case 'outdent':
        return this.indent(-1);
      case 'line-height':
        return this.setLineHeight(arg);
      case 'line-height-custom':
        this.restoreSelection();
        return this.openDialog({ kind: 'line-height' });
      case 'space-before':
        return this.toggleSpace('margin-top');
      case 'space-after':
        return this.toggleSpace('margin-bottom');
      case 'hr':
        return this.insertHr();
      case 'link':
        return this.openLinkDialog();
      case 'image':
        return this.openImageDialog(this.selectedImage && this.content.contains(this.selectedImage) ? this.selectedImage : null);
      case 'file':
        this.restoreSelection();
        this.fileInputRef()!.nativeElement.click();
        return;
      case 'table-dialog':
        this.restoreSelection();
        return this.openDialog({ kind: 'table-insert' });
      case 'video':
      case 'media':
      case 'chars':
      case 'html':
        this.restoreSelection();
        return this.openDialog({ kind: name } as HeDialog);
      case 'emoji-dialog':
        this.restoreSelection();
        return this.openDialog({ kind: 'emoji' });
      case 'table-props':
        return this.openTableProps();
      case 'cell-props':
        return this.openCellProps();
      case 'row-above':
      case 'row-below':
      case 'row-delete':
      case 'col-left':
      case 'col-right':
      case 'col-delete':
      case 'merge':
      case 'split':
      case 'table-delete':
        return this.tableCommand(name);
    }
  }

  /** `document.execCommand`: ainda é o único caminho que o navegador oferece para formatar a seleção. */
  private native(command: string, value?: string, css = false): boolean {
    try {
      this.doc.execCommand('styleWithCSS', false, css ? 'true' : 'false');
    } catch {
      // Sem o comando: a formatação sai em tags (<b>, <font>), que o editor também entende.
    }
    try {
      return this.doc.execCommand(command, false, value);
    } catch {
      return false;
    }
  }

  private inlineCommand(command: string): void {
    this.restoreSelection();
    this.native(command);
    this.record();
  }

  /** Embrulha (ou desembrulha) a seleção numa tag em linha. Não atravessa blocos: fica no bloco do começo. */
  private toggleInlineTag(tag: string, style?: string): void {
    const range = this.restoreSelection();
    const el = this.content;
    const existing = closestIn<HTMLElement>(el, range.startContainer, tag);
    if (existing && (range.collapsed || existing.contains(range.endContainer))) {
      unwrapElement(existing);
    } else {
      const startBlock = closestIn(el, range.startContainer, TEXT_BLOCK_SELECTOR);
      const endBlock = closestIn(el, range.endContainer, TEXT_BLOCK_SELECTOR);
      if (startBlock && endBlock !== startBlock) range.setEnd(startBlock, startBlock.childNodes.length);
      const wrapper = this.doc.createElement(tag);
      if (style) wrapper.setAttribute('style', style);
      wrapSelection(range, wrapper);
    }
    this.record();
  }

  private removeFormat(): void {
    const range = this.restoreSelection();
    const el = this.content;
    this.native('removeFormat');
    const after = currentRange(el) ?? range;
    el.querySelectorAll('code, mark, small, kbd, span, font').forEach((n) => {
      if (after.intersectsNode(n) && !n.closest('pre')) unwrapElement(n);
    });
    selectedBlocks(el, after).forEach((b) => b.removeAttribute('style'));
    this.record();
    this.announce(tr('editor.formattingCleared'));
  }

  private clearAllStyles(): void {
    const el = this.content;
    el.querySelectorAll('[style]').forEach((n) => n.removeAttribute('style'));
    el.querySelectorAll('font').forEach((n) => unwrapElement(n));
    this.record();
    this.showNotice(tr('bdl.editor.stylesCleared'), 'info');
  }

  private togglePainter(): void {
    if (this.painter()) {
      this.painter.set(null);
      this.announce(tr('editor.copyFormattingCanceled'));
      return;
    }
    const range = this.restoreSelection();
    this.painter.set(this.captureFormat(range));
    this.announce(tr('editor.formattingCopiedSelectTheTextThatWillRec'));
  }

  private captureFormat(range: Range): CopiedFormat {
    const anchor = elementOf(range.startContainer) ?? this.content;
    const chain = this.inlineChain(anchor);
    const tags = new Set(chain.map((n) => n.localName));
    const css = (prop: string): string => chain.map((n) => n.style.getPropertyValue(prop)).find(Boolean) ?? '';
    const font = chain.find((n) => n.localName === 'font');
    const decoration = `${css('text-decoration')} ${css('text-decoration-line')}`;
    return {
      bold: tags.has('b') || tags.has('strong') || /bold|[6-9]00/.test(css('font-weight')),
      italic: tags.has('i') || tags.has('em') || css('font-style') === 'italic',
      underline: tags.has('u') || decoration.includes('underline'),
      strike: tags.has('s') || tags.has('strike') || tags.has('del') || decoration.includes('line-through'),
      sup: tags.has('sup'),
      sub: tags.has('sub'),
      code: tags.has('code'),
      fontFamily: css('font-family') || font?.getAttribute('face') || '',
      fontSize: css('font-size'),
      color: css('color') || font?.getAttribute('color') || '',
      background: css('background-color'),
    };
  }

  private applyCopiedFormat(format: CopiedFormat): void {
    this.restoreSelection();
    this.native('removeFormat');
    if (format.bold) this.native('bold');
    if (format.italic) this.native('italic');
    if (format.underline) this.native('underline');
    if (format.strike) this.native('strikeThrough');
    if (format.sup) this.native('superscript');
    if (format.sub) this.native('subscript');
    if (format.fontFamily) this.native('fontName', format.fontFamily, true);
    if (format.fontSize) {
      this.native('fontSize', '7', true);
      this.replaceSizeMarkers(format.fontSize);
    }
    if (format.color) this.native('foreColor', format.color, true);
    if (format.background && !this.native('hiliteColor', format.background, true)) {
      this.native('backColor', format.background, true);
    }
    if (format.code) {
      const range = currentRange(this.content);
      if (range && !range.collapsed) wrapSelection(range, this.doc.createElement('code'));
    }
    this.record();
    this.announce(tr('editor.formattingApplied'));
  }

  protected onContentPointerUp(): void {
    const format = this.painter();
    if (!format) return;
    const range = currentRange(this.content);
    if (!range || range.collapsed) return;
    this.painter.set(null);
    this.applyCopiedFormat(format);
  }

  /** Teclado: a seleção com Shift+setas termina quando o Shift é solto. */
  protected onContentKeyup(event: KeyboardEvent): void {
    if (event.key === 'Shift') this.onContentPointerUp();
  }

  private setBlock(tag: string): void {
    const range = this.restoreSelection();
    const el = this.content;
    if (tag === 'blockquote') {
      const quote = closestIn<HTMLElement>(el, range.startContainer, 'blockquote');
      if (quote) {
        // Citação de novo = tirar a citação.
        const hasBlocks = Array.from(quote.children).some((c) => BLOCK_TAGS.has(c.localName));
        if (hasBlocks) {
          unwrapElement(quote);
        } else {
          const p = this.doc.createElement('p');
          while (quote.firstChild) p.appendChild(quote.firstChild);
          quote.replaceWith(p);
        }
        this.record();
        return;
      }
    }
    this.native('formatBlock', `<${tag}>`);
    this.record();
  }

  private applyPreset(id: string): void {
    const preset = FORMAT_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    if (preset.kind === 'inline') {
      this.toggleInlineTag(preset.tag, preset.style);
      return;
    }
    const range = this.restoreSelection();
    this.native('formatBlock', `<${preset.tag}>`);
    const after = currentRange(this.content) ?? range;
    selectedBlocks(this.content, after).forEach((b) => {
      if (b.localName === preset.tag && preset.style) b.setAttribute('style', preset.style);
    });
    this.record();
  }

  /** Estilo em linha na seleção; com o cursor parado, o próximo texto digitado já sai com ele. */
  private styleSelection(range: Range, prop: string, value: string): void {
    const span = this.doc.createElement('span');
    span.style.setProperty(prop, value);
    wrapSelection(range, span);
  }

  /** Tira um estilo em linha dos elementos que a seleção toca (e dos que a envolvem). */
  private clearInlineStyle(range: Range, prop: string, fontAttr: string | null): void {
    const el = this.content;
    const targets = new Set<HTMLElement>();
    el.querySelectorAll<HTMLElement>('span, font, mark').forEach((n) => {
      if (range.intersectsNode(n)) targets.add(n);
    });
    for (let n = elementOf(range.startContainer); n && n !== el; n = n.parentElement) {
      if (n.matches('span, font, mark')) targets.add(n as HTMLElement);
    }
    targets.forEach((n) => {
      n.style.removeProperty(prop);
      if (fontAttr) n.removeAttribute(fontAttr);
      if (!n.getAttribute('style')) n.removeAttribute('style');
      if (n.localName !== 'mark' && !n.attributes.length) unwrapElement(n);
      else if (n.localName === 'mark' && prop === 'background-color') unwrapElement(n);
    });
  }

  private applyFont(value: string): void {
    const range = this.restoreSelection();
    if (!value) this.clearInlineStyle(range, 'font-family', 'face');
    else if (range.collapsed) this.styleSelection(range, 'font-family', value);
    else this.native('fontName', value, true);
    this.record();
  }

  private applySize(px: string): void {
    const size = `${parseInt(px, 10) || 16}px`;
    const range = this.restoreSelection();
    if (range.collapsed) {
      this.styleSelection(range, 'font-size', size);
    } else {
      // O navegador só conhece tamanhos 1–7: aplica o 7 e troca a marca pelo tamanho em pixels.
      this.native('fontSize', '7', true);
      this.replaceSizeMarkers(size);
    }
    this.record();
  }

  private replaceSizeMarkers(size: string): void {
    const el = this.content;
    const touched: HTMLElement[] = [];
    el.querySelectorAll<HTMLElement>('font[size="7"]').forEach((font) => {
      const span = this.doc.createElement('span');
      span.style.fontSize = size;
      const color = font.getAttribute('color');
      const face = font.getAttribute('face');
      if (color) span.style.color = color;
      if (face) span.style.fontFamily = face;
      while (font.firstChild) span.appendChild(font.firstChild);
      font.replaceWith(span);
      touched.push(span);
    });
    el.querySelectorAll<HTMLElement>('[style*="xxx-large"]').forEach((n) => {
      n.style.fontSize = size;
      touched.push(n);
    });
    if (touched.length) {
      const range = this.doc.createRange();
      range.setStart(touched[0], 0);
      const last = touched[touched.length - 1];
      range.setEnd(last, last.childNodes.length);
      selectRange(range);
    }
  }

  private applyColor(kind: ColorKind, color: string): void {
    if (color) {
      if (kind === 'color') this.textColor.set(color);
      else this.highlightColor.set(color);
    }
    const range = this.restoreSelection();
    const prop = kind === 'color' ? 'color' : 'background-color';
    if (!color) this.clearInlineStyle(range, prop, kind === 'color' ? 'color' : null);
    else if (range.collapsed) this.styleSelection(range, prop, color);
    else if (kind === 'color') this.native('foreColor', color, true);
    else if (!this.native('hiliteColor', color, true)) this.native('backColor', color, true);
    this.record();
  }

  private align(direction: 'left' | 'center' | 'right' | 'justify'): void {
    const image = this.selectedImage;
    if (image && this.content.contains(image)) {
      this.applyImageAlign(image, direction === 'justify' ? 'none' : direction);
      this.record();
      return;
    }
    this.restoreSelection();
    const commands = { left: 'justifyLeft', center: 'justifyCenter', right: 'justifyRight', justify: 'justifyFull' };
    this.native(commands[direction], undefined, true);
    this.record();
  }

  private toggleList(tag: 'ul' | 'ol', style: string, onlyStyle: boolean): void {
    const range = this.restoreSelection();
    const el = this.content;
    const currentList = closestIn<HTMLElement>(el, range.startContainer, 'li')?.parentElement;
    if (!onlyStyle || currentList?.localName !== tag) {
      this.native(tag === 'ul' ? 'insertUnorderedList' : 'insertOrderedList');
    }
    if (style) {
      const after = currentRange(el) ?? range;
      const list = closestIn<HTMLElement>(el, after.startContainer, tag);
      if (list) {
        if (style === 'disc' || style === 'decimal') list.style.removeProperty('list-style-type');
        else list.style.listStyleType = style;
        if (!list.getAttribute('style')) list.removeAttribute('style');
      }
    }
    this.record();
  }

  private indent(direction: 1 | -1): void {
    const range = this.restoreSelection();
    const el = this.content;
    if (closestIn(el, range.startContainer, 'li')) {
      this.native(direction > 0 ? 'indent' : 'outdent');
      this.record();
      return;
    }
    selectedBlocks(el, range).forEach((b) => {
      if (b.matches('td, th')) return;
      const current = parseInt(b.style.marginLeft || '0', 10) || 0;
      const next = Math.min(400, Math.max(0, current + 40 * direction));
      if (next) b.style.marginLeft = `${next}px`;
      else b.style.removeProperty('margin-left');
      if (!b.getAttribute('style')) b.removeAttribute('style');
    });
    this.record();
  }

  private setLineHeight(value: string): void {
    const range = this.restoreSelection();
    selectedBlocks(this.content, range).forEach((b) => {
      if (value) b.style.lineHeight = value;
      else b.style.removeProperty('line-height');
      if (!b.getAttribute('style')) b.removeAttribute('style');
    });
    this.record();
  }

  protected onCustomLineHeight(raw: string): void {
    const value = parseFloat(raw.replace(',', '.'));
    if (!(value > 0 && value <= 5)) {
      this.showNotice(tr('editor.lineHeightRange'), 'error');
      return;
    }
    this.afterDialog(() => this.setLineHeight(String(value)));
  }

  private toggleSpace(prop: 'margin-top' | 'margin-bottom'): void {
    const range = this.restoreSelection();
    const blocks = selectedBlocks(this.content, range).filter((b) => !b.matches('td, th'));
    const all = blocks.every((b) => !!b.style.getPropertyValue(prop));
    blocks.forEach((b) => {
      if (all) b.style.removeProperty(prop);
      else b.style.setProperty(prop, '16px');
      if (!b.getAttribute('style')) b.removeAttribute('style');
    });
    this.record();
  }

  private insertHr(): void {
    const range = this.restoreSelection();
    insertBlock(this.content, range, this.doc.createElement('hr'));
    this.record();
  }

  private insertTextAtCaret(text: string): void {
    this.restoreSelection();
    this.native('insertText', text);
    this.record();
  }

  /** HTML (já limpo) no cursor: em linha se só tiver texto e elementos em linha; senão, como blocos. */
  private insertFragment(html: string, asBlock: boolean): void {
    const el = this.content;
    const range = this.restoreSelection();
    const template = this.doc.createElement('template');
    template.innerHTML = sanitizeEditorHtml(html);
    const nodes = Array.from(template.content.childNodes).filter(
      (n) => n.nodeType !== Node.TEXT_NODE || (n.nodeValue ?? '').trim(),
    );
    if (!nodes.length) return;
    const isBlock = (n: Node): boolean => n.nodeType === Node.ELEMENT_NODE && BLOCK_TAGS.has((n as Element).localName);
    if (!nodes.some(isBlock)) {
      if (asBlock) {
        const p = this.doc.createElement('p');
        nodes.forEach((n) => p.appendChild(n));
        insertBlock(el, range, p);
      } else {
        const fragment = this.doc.createDocumentFragment();
        nodes.forEach((n) => fragment.appendChild(n));
        insertInline(range, fragment);
      }
      return;
    }
    const blocks: HTMLElement[] = [];
    let paragraph: HTMLElement | null = null;
    for (const node of nodes) {
      if (isBlock(node)) {
        paragraph = null;
        blocks.push(node as HTMLElement);
      } else {
        if (!paragraph) {
          paragraph = this.doc.createElement('p');
          blocks.push(paragraph);
        }
        paragraph.appendChild(node);
      }
    }
    insertBlock(el, range, blocks[0]);
    let previous = blocks[0];
    for (const block of blocks.slice(1)) {
      previous.after(block);
      previous = block;
    }
  }

  // ── Janelas ──

  private openDialog(dialog: HeDialog): void {
    this.closePopup(false);
    this.dialog.set(dialog);
  }

  /** Fecha a janela e roda a ação quando o texto volta a aceitar foco (o `inert` sai no render seguinte). */
  private afterDialog(action: () => void): void {
    this.dialog.set(null);
    this.dialogTarget = {};
    afterNextRender(action, { injector: this.injector });
  }

  protected closeDialog(): void {
    this.afterDialog(() => {
      if (this.sourceMode()) this.focus();
      else this.restoreSelection();
    });
  }

  private openLinkDialog(): void {
    const range = this.restoreSelection();
    const anchor = closestIn<HTMLAnchorElement>(this.content, range.startContainer, 'a');
    const data: HeLinkData = anchor
      ? {
          url: anchor.getAttribute('href') ?? '',
          text: anchor.textContent ?? '',
          title: anchor.getAttribute('title') ?? '',
          newTab: anchor.getAttribute('target') === '_blank',
        }
      : { url: '', text: range.toString(), title: '', newTab: false };
    this.openDialog({ kind: 'link', data, editing: !!anchor });
    this.dialogTarget = { anchor: anchor ?? undefined };
  }

  protected onLinkSubmit(data: HeLinkData): void {
    const anchor = this.dialogTarget.anchor;
    this.afterDialog(() => {
      const el = this.content;
      const range = this.restoreSelection();
      const apply = (a: HTMLAnchorElement): void => {
        a.setAttribute('href', data.url);
        if (data.title) a.setAttribute('title', data.title);
        else a.removeAttribute('title');
        if (data.newTab) {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        } else {
          a.removeAttribute('target');
          a.removeAttribute('rel');
        }
      };
      if (anchor && el.contains(anchor)) {
        apply(anchor);
        if ((anchor.textContent ?? '') !== data.text) anchor.textContent = data.text;
      } else if (!range.collapsed && range.toString() === data.text) {
        this.native('createLink', data.url);
        const after = currentRange(el) ?? range;
        el.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => {
          if (a.getAttribute('href') === data.url && after.intersectsNode(a)) apply(a);
        });
      } else {
        const a = this.doc.createElement('a');
        apply(a);
        a.textContent = data.text;
        insertInline(range, a);
      }
      this.record();
      this.announce(anchor ? tr('editor.linkUpdated') : tr('editor.linkInserted'));
    });
  }

  protected onLinkRemove(): void {
    const anchor = this.dialogTarget.anchor;
    this.afterDialog(() => {
      this.restoreSelection();
      if (anchor && this.content.contains(anchor)) unwrapElement(anchor);
      this.record();
      this.announce(tr('editor.linkRemoved'));
    });
  }

  private openImageDialog(image: HTMLImageElement | null): void {
    this.restoreSelection();
    this.openDialog({ kind: 'image', data: image ? this.imageData(image) : null });
    this.dialogTarget = { image: image ?? undefined };
  }

  private imageData(img: HTMLImageElement): HeImageData {
    const style = img.style;
    const align: HeImageAlign =
      style.float === 'left'
        ? 'left'
        : style.float === 'right'
          ? 'right'
          : style.display === 'block' && style.marginLeft === 'auto'
            ? 'center'
            : 'none';
    return {
      src: img.getAttribute('src') ?? '',
      alt: img.getAttribute('alt') ?? '',
      decorative: img.hasAttribute('alt') && img.getAttribute('alt') === '',
      width: img.getAttribute('width') ?? style.width ?? '',
      height: img.getAttribute('height') ?? '',
      align,
      title: img.getAttribute('title') ?? '',
    };
  }

  private applyImageAlign(img: HTMLImageElement, align: HeImageAlign): void {
    ['float', 'display', 'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left'].forEach((p) =>
      img.style.removeProperty(p),
    );
    if (align === 'left') {
      img.style.float = 'left';
      img.style.margin = '0 16px 8px 0';
    } else if (align === 'right') {
      img.style.float = 'right';
      img.style.margin = '0 0 8px 16px';
    } else if (align === 'center') {
      img.style.display = 'block';
      img.style.marginLeft = 'auto';
      img.style.marginRight = 'auto';
    }
  }

  protected onImageSubmit(data: HeImageData): void {
    const target = this.dialogTarget.image;
    this.afterDialog(() => {
      const el = this.content;
      const range = this.restoreSelection();
      const img = target && el.contains(target) ? target : this.doc.createElement('img');
      img.setAttribute('src', data.src);
      img.setAttribute('alt', data.alt);
      if (data.title) img.setAttribute('title', data.title);
      else img.removeAttribute('title');
      img.removeAttribute('width');
      img.removeAttribute('height');
      img.style.removeProperty('width');
      img.style.removeProperty('height');
      const width = data.width.replace(/px$/i, '');
      if (/^\d+$/.test(width)) img.setAttribute('width', width);
      else if (/^\d+(?:\.\d+)?%$/.test(width)) img.style.width = width;
      const height = data.height.replace(/px$/i, '');
      if (/^\d+$/.test(height)) img.setAttribute('height', height);
      img.style.maxWidth = '100%';
      if (!img.getAttribute('height')) img.style.height = 'auto';
      this.applyImageAlign(img, data.align);
      if (img !== target) insertInline(range, img);
      this.record();
      this.announce(target ? tr('editor.imageUpdated') : tr('editor.imageInserted'));
    });
  }

  protected onMediaSubmit(html: string): void {
    this.afterDialog(() => {
      this.insertFragment(html, true);
      this.record();
      this.announce(tr('editor.mediaInserted'));
    });
  }

  protected onElementSubmit(html: string): void {
    this.afterDialog(() => {
      this.insertFragment(html, false);
      this.record();
      this.announce(tr('editor.elementInserted'));
    });
  }

  protected onCharPicked(char: string): void {
    this.afterDialog(() => this.insertTextAtCaret(char));
  }

  protected onDialogEmoji(emoji: string): void {
    this.afterDialog(() => this.insertTextAtCaret(emoji));
  }

  protected insertEmoji(emoji: string): void {
    this.closePopup(false);
    this.insertTextAtCaret(emoji);
  }

  private openWordCount(): void {
    const text = this.sourceMode() ? htmlToText(this.source()) : nodeText(this.content);
    const { words, chars } = textStats(text);
    const root = this.sourceMode() ? parseHtml(sanitizeEditorHtml(this.source())) : this.content;
    const paragraphs = Array.from(root.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, blockquote, pre')).filter((b) =>
      hasContent(b),
    ).length;
    this.countDetail.set({ words, chars, charsNoSpaces: text.replace(/\s/g, '').length, paragraphs });
    this.openDialog({ kind: 'word-count' });
  }

  protected copyCode(): void {
    const clipboard = this.doc.defaultView?.navigator.clipboard;
    if (!clipboard) {
      this.showNotice(tr('editor.clipboardDenied'), 'error');
      return;
    }
    clipboard.writeText(this.previewHtml()).then(
      () => this.showNotice(tr('editor.codeCopied'), 'info'),
      () => this.showNotice(tr('editor.couldNotCopyTheCode'), 'error'),
    );
  }

  protected confirmDiscard(): void {
    this.dialog.set(null);
    this.discardRequest.emit();
  }

  private save(mode: HtmlEditorSaveMode): void {
    this.closePopup(false);
    if (this.emitTimer) {
      clearTimeout(this.emitTimer);
      this.emitTimer = null;
    }
    this.emitNow();
    this.saveRequest.emit(mode);
    if (mode === 'stay') {
      this.initialHtml = this.currentHtml();
      this.showNotice(tr('editor.saved'), 'info');
    }
  }

  // ── Tabelas ──

  protected insertTable(rows: number, cols: number, header: boolean, props?: HeTableData): void {
    this.closePopup(false);
    const range = this.restoreSelection();
    const table = createTable(this.doc, rows, cols, header);
    if (props) this.applyTableProps(table, props);
    insertBlock(this.content, range, table);
    this.caretInto(table.querySelector('td, th'));
    this.record();
    this.announce(tr('editor.tableInserted', { rows, cols }));
  }

  protected onTableInsert(data: HeTableData): void {
    this.afterDialog(() => this.insertTable(data.rows, data.cols, data.header, data));
  }

  private caretInto(node: Element | null): void {
    if (!node) return;
    const range = this.doc.createRange();
    range.selectNodeContents(node);
    range.collapse(true);
    selectRange(range);
    this.savedRange = range.cloneRange();
  }

  private openTableProps(): void {
    const range = this.restoreSelection();
    const table = closestIn<HTMLElement>(this.content, range.startContainer, 'td, th')?.closest('table');
    if (!table) return;
    const first = table.querySelector<HTMLElement>('td, th');
    const borderWidth = first ? parseInt(first.style.borderTopWidth || first.style.borderWidth || '', 10) : NaN;
    const padding = first ? parseInt(first.style.paddingTop || first.style.padding || '', 10) : NaN;
    const style = table.style;
    const data: HeTableData = {
      rows: table.rows.length,
      cols: mapTable(table).width,
      header: !!table.tHead,
      caption: !!table.caption,
      width: style.width || table.getAttribute('width') || '',
      borderWidth: String(Number.isNaN(borderWidth) ? Number(table.getAttribute('border') ?? 0) : borderWidth),
      borderColor: toHexColor(first?.style.borderTopColor || first?.style.borderColor || '', '#c4c4c4'),
      padding: String(Number.isNaN(padding) ? 8 : padding),
      background: style.backgroundColor ? toHexColor(style.backgroundColor) : '',
      align:
        style.marginLeft === 'auto' && style.marginRight === 'auto'
          ? 'center'
          : style.marginLeft === 'auto'
            ? 'right'
            : style.marginRight === 'auto'
              ? 'left'
              : 'none',
    };
    this.openDialog({ kind: 'table-props', data });
    this.dialogTarget = { table };
  }

  private renameCell(cell: HTMLTableCellElement, tag: 'td' | 'th'): HTMLTableCellElement {
    if (cell.localName === tag) return cell;
    const next = this.doc.createElement(tag);
    Array.from(cell.attributes).forEach((a) => next.setAttribute(a.name, a.value));
    while (cell.firstChild) next.appendChild(cell.firstChild);
    cell.replaceWith(next);
    return next;
  }

  private applyTableProps(table: HTMLTableElement, data: HeTableData): void {
    table.style.borderCollapse = 'collapse';
    const width = data.width.trim();
    if (!width) table.style.removeProperty('width');
    else table.style.width = /^\d+$/.test(width) ? `${width}px` : width;
    table.removeAttribute('width');
    table.removeAttribute('border');
    if (data.background) table.style.backgroundColor = data.background;
    else table.style.removeProperty('background-color');
    table.style.removeProperty('margin-left');
    table.style.removeProperty('margin-right');
    if (data.align === 'center' || data.align === 'right') table.style.marginLeft = 'auto';
    if (data.align === 'center' || data.align === 'left') table.style.marginRight = 'auto';
    const border = Number(data.borderWidth) || 0;
    const padding = Number(data.padding) || 0;
    table.querySelectorAll<HTMLElement>('td, th').forEach((cell) => {
      if (cell.closest('table') !== table) return;
      cell.style.border = border > 0 ? `${border}px solid ${data.borderColor || '#c4c4c4'}` : 'none';
      cell.style.padding = `${padding}px`;
    });
    if (data.header && !table.tHead && table.rows[0]) {
      const first = table.rows[0];
      table.createTHead().appendChild(first);
      Array.from(first.cells).forEach((c) => this.renameCell(c, 'th'));
    } else if (!data.header && table.tHead) {
      const head = table.tHead;
      const body = table.tBodies[0] ?? table.appendChild(this.doc.createElement('tbody'));
      Array.from(head.rows)
        .reverse()
        .forEach((row) => {
          body.insertBefore(row, body.firstChild);
          Array.from(row.cells).forEach((c) => this.renameCell(c, 'td'));
        });
      head.remove();
    }
    if (data.caption && !table.caption) table.createCaption().textContent = tr('bdl.editor.tableCaption');
    else if (!data.caption && table.caption) table.deleteCaption();
  }

  protected onTableProps(data: HeTableData): void {
    const table = this.dialogTarget.table;
    this.afterDialog(() => {
      this.restoreSelection();
      if (!table || !this.content.contains(table)) return;
      this.applyTableProps(table, data);
      if (!currentRange(this.content)) this.caretInto(table.querySelector('td, th'));
      this.record();
      this.announce(tr('editor.tablePropertiesApplied'));
    });
  }

  private openCellProps(): void {
    const range = this.restoreSelection();
    const cells = this.selectedCells(range);
    const cell = cells[0];
    if (!cell) return;
    const data: HeCellData = {
      width: cell.style.width,
      height: cell.style.height,
      background: cell.style.backgroundColor ? toHexColor(cell.style.backgroundColor) : '',
      borderColor: '',
      hAlign: (['left', 'center', 'right', 'justify'].includes(cell.style.textAlign) ? cell.style.textAlign : '') as HeCellData['hAlign'],
      vAlign: (['top', 'middle', 'bottom'].includes(cell.style.verticalAlign) ? cell.style.verticalAlign : '') as HeCellData['vAlign'],
      header: cell.localName === 'th',
    };
    this.openDialog({ kind: 'cell-props', data });
    this.dialogTarget = { cells };
  }

  protected onCellProps(data: HeCellData): void {
    const cells = this.dialogTarget.cells ?? [];
    this.afterDialog(() => {
      const size = (value: string): string => (/^\d+$/.test(value.trim()) ? `${value.trim()}px` : value.trim());
      let first: HTMLTableCellElement | null = null;
      cells.forEach((original) => {
        if (!this.content.contains(original)) return;
        const cell = this.renameCell(original, data.header ? 'th' : 'td');
        first ??= cell;
        const set = (prop: string, value: string): void => {
          if (value) cell.style.setProperty(prop, value);
          else cell.style.removeProperty(prop);
        };
        set('width', size(data.width));
        set('height', size(data.height));
        set('background-color', data.background);
        if (data.borderColor) cell.style.borderColor = data.borderColor;
        set('text-align', data.hAlign);
        set('vertical-align', data.vAlign);
        if (!cell.getAttribute('style')) cell.removeAttribute('style');
      });
      this.content.focus({ preventScroll: true });
      this.caretInto(first);
      this.record();
      this.announce(tr('editor.cellPropertiesApplied'));
    });
  }

  private removeTable(table: HTMLTableElement): void {
    const next = table.nextElementSibling;
    if (next && next.localName === 'p') {
      table.remove();
      this.caretInto(next);
    } else {
      const p = this.doc.createElement('p');
      p.appendChild(this.doc.createElement('br'));
      table.replaceWith(p);
      this.caretInto(p);
    }
  }

  private tableCommand(name: string): void {
    const range = this.restoreSelection();
    const cells = this.selectedCells(range);
    const cell = cells[0];
    const table = cell?.closest('table');
    if (!cell || !table) return;
    let focus: Element | null = cell;
    const map = mapTable(table);
    const box = boundingBox(map, cells);
    switch (name) {
      case 'row-above':
        insertRow(table, cell, false);
        break;
      case 'row-below':
        insertRow(table, cell, true);
        break;
      case 'col-left':
        insertColumn(table, cell, false);
        break;
      case 'col-right':
        insertColumn(table, cell, true);
        break;
      case 'row-delete':
        if (!box) return;
        if (box.row === 0 && box.rowEnd === map.rows.length - 1) {
          this.removeTable(table);
          focus = null;
        } else {
          deleteRows(table, box.row, box.rowEnd);
          focus = table.rows[Math.min(box.row, table.rows.length - 1)]?.cells[0] ?? null;
        }
        break;
      case 'col-delete':
        if (!box) return;
        if (box.col === 0 && box.colEnd === map.width - 1) {
          this.removeTable(table);
          focus = null;
        } else {
          deleteColumns(table, box.col, box.colEnd);
          const after = mapTable(table);
          focus = after.grid[Math.min(box.row, after.rows.length - 1)]?.[Math.min(box.col, after.width - 1)] ?? null;
        }
        break;
      case 'merge':
        focus = mergeCells(table, cells);
        break;
      case 'split':
        splitCell(table, cell);
        break;
      case 'table-delete':
        this.removeTable(table);
        focus = null;
        break;
    }
    if (focus && this.content.contains(focus)) this.caretInto(focus);
    this.record();
  }

  // ── Imagem selecionada ──

  private setSelectedImage(img: HTMLImageElement | null): void {
    if (this.selectedImage && this.selectedImage !== img) this.selectedImage.classList.remove('bdl-he-is-selected');
    if (this.selectedImage && !this.selectedImage.classList.length) this.selectedImage.removeAttribute('class');
    this.selectedImage = img;
    img?.classList.add('bdl-he-is-selected');
  }

  protected onContentClick(event: MouseEvent): void {
    const target = event.target as Element;
    if (target instanceof HTMLImageElement && this.content.contains(target)) {
      this.setSelectedImage(target);
      const range = this.doc.createRange();
      range.selectNode(target);
      selectRange(range);
      this.savedRange = range.cloneRange();
    } else {
      this.setSelectedImage(null);
    }
  }

  protected onContentDblClick(event: MouseEvent): void {
    const target = event.target as Element;
    if (target instanceof HTMLImageElement && this.content.contains(target)) this.openImageDialog(target);
  }

  // ── Digitação, colar e soltar ──

  /** Raiz vazia (tudo apagado) volta a ter um parágrafo; texto solto na raiz entra num `<p>`. */
  private normalizeRoot(): void {
    const el = this.content;
    const meaningful = Array.from(el.childNodes).filter(
      (n) => n.nodeType === Node.ELEMENT_NODE || (n.nodeType === Node.TEXT_NODE && (n.nodeValue ?? '').trim()),
    );
    if (!meaningful.length || (meaningful.length === 1 && meaningful[0].nodeName === 'BR')) {
      el.innerHTML = '<p><br></p>';
      this.caretInto(el.firstElementChild);
      return;
    }
    const hasBlock = meaningful.some((n) => n.nodeType === Node.ELEMENT_NODE && BLOCK_TAGS.has((n as Element).localName));
    if (!hasBlock) {
      const p = this.doc.createElement('p');
      while (el.firstChild) p.appendChild(el.firstChild);
      el.appendChild(p);
      const range = this.doc.createRange();
      range.selectNodeContents(p);
      range.collapse(false);
      selectRange(range);
    }
  }

  protected onInput(event: Event): void {
    this.normalizeRoot();
    const type = (event as InputEvent).inputType ?? '';
    const typing = ['insertText', 'insertCompositionText', 'deleteContentBackward', 'deleteContentForward'].includes(type);
    this.record(typing);
  }

  protected onBeforeInput(event: Event): void {
    const type = (event as InputEvent).inputType;
    if (type === 'historyUndo' || type === 'historyRedo') {
      event.preventDefault();
      if (type === 'historyUndo') this.undo();
      else this.redo();
    }
  }

  protected onContentKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.painter()) {
      event.preventDefault();
      event.stopPropagation();
      this.painter.set(null);
      this.announce(tr('editor.copyFormattingCanceled'));
      return;
    }
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 'z') {
      event.preventDefault();
      if (event.shiftKey) this.redo();
      else this.undo();
      return;
    }
    if (key === 'y') {
      event.preventDefault();
      this.redo();
      return;
    }
    // Pelo editor, e não pelo navegador: assim negrito sai <b>, e não <span style="font-weight">.
    const shortcuts: Record<string, string> = { b: 'bold', i: 'italic', u: 'underline', k: 'link', f: 'find' };
    if (shortcuts[key] && !event.shiftKey) {
      event.preventDefault();
      this.exec(shortcuts[key]);
    }
  }

  protected onPaste(event: ClipboardEvent): void {
    const data = event.clipboardData;
    if (!data) return;
    event.preventDefault();
    const images = Array.from(data.files).filter((f) => f.type.startsWith('image/'));
    const html = data.getData('text/html');
    const text = data.getData('text/plain');
    if (images.length && !html) {
      void this.insertFiles(images);
      return;
    }
    if (html && !this.pasteAsText()) this.insertPastedHtml(cleanPastedHtml(html));
    else this.insertPlainText(text);
  }

  private insertPastedHtml(html: string): void {
    this.restoreSelection();
    if (!html.trim()) return;
    this.native('insertHTML', html);
    this.record();
  }

  private insertPlainText(text: string): void {
    this.restoreSelection();
    if (!text) return;
    if (/\n/.test(text)) this.native('insertHTML', textToHtml(text));
    else this.native('insertText', text);
    this.record();
  }

  private async pasteFromClipboard(plain: boolean): Promise<void> {
    const clipboard = this.doc.defaultView?.navigator.clipboard;
    try {
      if (!clipboard) throw new Error('sem clipboard');
      if (!plain && !this.pasteAsText() && clipboard.read) {
        for (const item of await clipboard.read()) {
          if (item.types.includes('text/html')) {
            this.insertPastedHtml(cleanPastedHtml(await (await item.getType('text/html')).text()));
            return;
          }
          const imageType = item.types.find((t) => t.startsWith('image/'));
          if (imageType) {
            const blob = await item.getType(imageType);
            await this.insertFiles([new File([blob], tr('bdl.editor.pastedImageName'), { type: imageType })]);
            return;
          }
        }
      }
      this.insertPlainText(await clipboard.readText());
    } catch {
      this.showNotice(tr('editor.clipboardDeniedPaste'), 'error');
    }
  }

  protected onDrop(event: DragEvent): void {
    if (this.internalDrag) {
      // Arrastar dentro do texto: o navegador move, e o `input` grava o passo.
      this.internalDrag = false;
      return;
    }
    const data = event.dataTransfer;
    if (!data) return;
    const files = Array.from(data.files);
    const html = data.getData('text/html');
    const text = data.getData('text/plain');
    if (!files.length && !html && !text) return;
    event.preventDefault();
    const point = this.caretFromPoint(event.clientX, event.clientY);
    if (point && isInside(this.content, point.startContainer)) {
      this.content.focus({ preventScroll: true });
      selectRange(point);
      this.savedRange = point.cloneRange();
    }
    if (files.length) void this.insertFiles(files);
    else if (html && !this.pasteAsText()) this.insertPastedHtml(cleanPastedHtml(html));
    else this.insertPlainText(text);
  }

  private caretFromPoint(x: number, y: number): Range | null {
    const doc = this.doc as Document & {
      caretRangeFromPoint?: (x: number, y: number) => Range | null;
      caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
    };
    if (doc.caretPositionFromPoint) {
      const position = doc.caretPositionFromPoint(x, y);
      if (!position) return null;
      const range = doc.createRange();
      range.setStart(position.offsetNode, position.offset);
      range.collapse(true);
      return range;
    }
    return doc.caretRangeFromPoint?.(x, y) ?? null;
  }

  protected onFilePicked(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    input.value = '';
    if (files.length) void this.insertFiles(files);
  }

  /** Imagem entra como imagem; qualquer outro arquivo, como link de download com o nome e o tamanho. */
  private async insertFiles(files: readonly File[]): Promise<void> {
    for (const file of files) {
      const isImage = file.type.startsWith('image/');
      try {
        const src = await fileToSource(file, isImage ? 'image' : 'file', this.uploadFile(), this.maxInlineFileSize());
        const range = this.restoreSelection();
        if (isImage) {
          const img = this.doc.createElement('img');
          img.setAttribute('src', src);
          img.setAttribute('alt', file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
          img.style.maxWidth = '100%';
          img.style.height = 'auto';
          insertInline(range, img);
        } else {
          const link = this.doc.createElement('a');
          link.setAttribute('href', src);
          link.setAttribute('download', file.name);
          link.setAttribute('title', tr('editor.downloadFile', { name: file.name }));
          link.textContent = `📎 ${file.name} (${formatBytes(file.size)})`;
          const fragment = this.doc.createDocumentFragment();
          fragment.append(link, this.doc.createTextNode(' '));
          insertInline(range, fragment);
        }
        this.record();
        this.announce(isImage ? tr('editor.imageInserted') : tr('editor.fileInserted', { name: file.name }));
      } catch (err) {
        this.showNotice(err instanceof Error ? err.message : tr('editor.fileInsertFail', { name: file.name }), 'error');
      }
    }
  }

  // ── Código-fonte, tela cheia, busca ──

  private toggleSource(): void {
    const el = this.content;
    if (this.sourceMode()) {
      const html = sanitizeEditorHtml(this.source());
      el.innerHTML = html.trim() ? html : '<p><br></p>';
      this.sourceMode.set(false);
      this.savedRange = null;
      this.record();
      afterNextRender(
        () => {
          el.focus({ preventScroll: true });
          selectRange(caretAtEnd(el));
        },
        { injector: this.injector },
      );
      return;
    }
    this.closePopup(false);
    this.findOpen.set(false);
    this.painter.set(null);
    this.source.set(this.serialize());
    this.sourceMode.set(true);
    afterNextRender(() => this.focus(), { injector: this.injector });
  }

  protected onSourceInput(value: string): void {
    this.source.set(value);
    this.stats.set(textStats(htmlToText(value)));
    this.scheduleEmit();
  }

  private toggleFullscreen(): void {
    const root = this.rootEl;
    const doc = root.ownerDocument;
    if (doc.fullscreenElement === root) {
      void doc.exitFullscreen();
      return;
    }
    if (this.isFullscreen()) {
      this.isFullscreen.set(false);
      return;
    }
    if (root.requestFullscreen) {
      root.requestFullscreen().catch(() => this.isFullscreen.set(true));
    } else {
      this.isFullscreen.set(true);
    }
  }

  protected onFullscreenChange(): void {
    const root = this.rootRef()?.nativeElement;
    if (root) this.isFullscreen.set(root.ownerDocument.fullscreenElement === root);
  }

  protected closeFind(): void {
    this.findOpen.set(false);
    afterNextRender(() => this.restoreSelection(), { injector: this.injector });
  }

  // ── Avisos ──

  private announce(text: string): void {
    this.announcement.set('');
    setTimeout(() => this.announcement.set(text), 50);
  }

  private showNotice(text: string, tone: 'info' | 'error'): void {
    if (this.noticeTimer) clearTimeout(this.noticeTimer);
    this.notice.set({ text, tone });
    if (!this.showStatusbar()) this.announce(text);
    this.noticeTimer = setTimeout(() => this.notice.set(null), tone === 'error' ? 8000 : 4000);
  }
}
