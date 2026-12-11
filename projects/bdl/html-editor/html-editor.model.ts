import { tr } from '@epogram/bdl';
/** API pública e tipos internos do editor HTML. */

/**
 * Sobe um arquivo escolhido no editor (imagem, vídeo, áudio, anexo) e devolve o endereço público dele.
 * Sem esta função o editor embute o arquivo no próprio HTML (`data:`), até `maxInlineFileSize`.
 */
export type HtmlEditorUploadFn = (file: File, kind: HtmlEditorFileKind) => Promise<string>;
export type HtmlEditorFileKind = 'image' | 'video' | 'audio' | 'file';

/** O que o botão Salvar pede: salvar e fechar, ou salvar e continuar editando. */
export type HtmlEditorSaveMode = 'close' | 'stay';

/** Item de menu (menu principal, "⋯", listas de estilo). `children` abre um submenu. */
export interface HeMenuItem {
  readonly id: string;
  readonly label: string;
  readonly icon?: string;
  readonly shortcut?: string;
  /** `true`/`false` = item marcável (menuitemcheckbox); ausente = ação. */
  readonly checked?: boolean;
  /** Com `checked`: um entre vários (menuitemradio). */
  readonly radio?: boolean;
  readonly disabled?: boolean;
  readonly separatorBefore?: boolean;
  /** Estilo da amostra no rótulo (a fonte na lista de fontes, por exemplo). */
  readonly sampleStyle?: string;
  /** Amostra de cor ao lado do rótulo (o rótulo continua na cor do texto, por contraste). */
  readonly swatch?: string;
  readonly children?: readonly HeMenuItem[];
}

/** Por que um menu fechou: o editor decide para onde vai o foco. */
export type HeMenuCloseReason = 'escape' | 'tab' | 'left' | 'right' | 'select';

/** Estado da seleção que os botões espelham (pressionado, rótulo do estilo, da fonte, do tamanho). */
export interface HeFormatState {
  readonly bold: boolean;
  readonly italic: boolean;
  readonly underline: boolean;
  readonly strike: boolean;
  readonly sup: boolean;
  readonly sub: boolean;
  readonly code: boolean;
  readonly block: string;
  readonly align: 'left' | 'center' | 'right' | 'justify';
  readonly ul: boolean;
  readonly ol: boolean;
  readonly fontLabel: string;
  readonly fontSize: string;
  readonly lineHeight: string;
  readonly spaceBefore: boolean;
  readonly spaceAfter: boolean;
  readonly inLink: boolean;
  readonly inTable: boolean;
  readonly canMerge: boolean;
  readonly canSplit: boolean;
}

export const EMPTY_FORMAT_STATE: HeFormatState = {
  bold: false,
  italic: false,
  underline: false,
  strike: false,
  sup: false,
  sub: false,
  code: false,
  block: 'p',
  align: 'left',
  ul: false,
  ol: false,
  get fontLabel() {
    return tr('editor.default');
  },
  fontSize: '16',
  lineHeight: '',
  spaceBefore: false,
  spaceAfter: false,
  inLink: false,
  inTable: false,
  canMerge: false,
  canSplit: false,
};

export interface HeLinkData {
  readonly url: string;
  readonly text: string;
  readonly title: string;
  readonly newTab: boolean;
}

export type HeImageAlign = 'none' | 'left' | 'center' | 'right';

export interface HeImageData {
  readonly src: string;
  readonly alt: string;
  readonly decorative: boolean;
  readonly width: string;
  readonly height: string;
  readonly align: HeImageAlign;
  readonly title: string;
}

export interface HeTableData {
  readonly rows: number;
  readonly cols: number;
  readonly header: boolean;
  readonly caption: boolean;
  readonly width: string;
  readonly borderWidth: string;
  readonly borderColor: string;
  readonly padding: string;
  readonly background: string;
  readonly align: 'none' | 'left' | 'center' | 'right';
}

export interface HeCellData {
  readonly width: string;
  readonly height: string;
  readonly background: string;
  readonly borderColor: string;
  readonly hAlign: '' | 'left' | 'center' | 'right' | 'justify';
  readonly vAlign: '' | 'top' | 'middle' | 'bottom';
  readonly header: boolean;
}

/** Janelas do editor. Só uma aberta por vez. */
export type HeDialog =
  | { readonly kind: 'link'; readonly data: HeLinkData; readonly editing: boolean }
  | { readonly kind: 'image'; readonly data: HeImageData | null }
  | { readonly kind: 'video' }
  | { readonly kind: 'media' }
  | { readonly kind: 'table-insert' }
  | { readonly kind: 'table-props'; readonly data: HeTableData }
  | { readonly kind: 'cell-props'; readonly data: HeCellData }
  | { readonly kind: 'chars' }
  | { readonly kind: 'emoji' }
  | { readonly kind: 'html' }
  | { readonly kind: 'code-view' }
  | { readonly kind: 'preview' }
  | { readonly kind: 'word-count' }
  | { readonly kind: 'line-height' }
  | { readonly kind: 'discard' };
