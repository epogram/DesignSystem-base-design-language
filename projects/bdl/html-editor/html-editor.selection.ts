import { signal } from '@angular/core';

/**
 * Seleção e histórico do editor.
 *
 * O desfazer é do editor, não do navegador: tabela, espaçamento, recuo e lista mexem no DOM direto, e o
 * desfazer nativo não enxerga essas mudanças (e se perde de vez depois de um `innerHTML`). Cada estado guarda
 * o HTML e a seleção como caminho de índices a partir da raiz, que sobrevive à troca do DOM.
 */

export interface SerializedPoint {
  readonly path: readonly number[];
  readonly offset: number;
}

export interface SerializedSelection {
  readonly start: SerializedPoint;
  readonly end: SerializedPoint;
}

export interface Snapshot {
  readonly html: string;
  selection: SerializedSelection | null;
}

/** Blocos de texto: onde espaçamento, recuo e alinhamento se aplicam. */
export const TEXT_BLOCK_SELECTOR = 'p,h1,h2,h3,h4,h5,h6,li,pre,blockquote,address,div,dt,dd,figcaption,td,th,caption,summary';

export function isInside(root: Node, node: Node | null): boolean {
  return !!node && (node === root || root.contains(node));
}

export function currentRange(root: HTMLElement): Range | null {
  const selection = root.ownerDocument.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  return isInside(root, range.commonAncestorContainer) ? range : null;
}

export function selectRange(range: Range): void {
  const selection = range.startContainer.ownerDocument?.getSelection();
  if (!selection) return;
  selection.removeAllRanges();
  selection.addRange(range);
}

export function elementOf(node: Node | null): Element | null {
  if (!node) return null;
  return node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
}

/** O ancestral mais próximo dentro do editor que casa com o seletor (o próprio editor não conta). */
export function closestIn<T extends Element>(root: HTMLElement, node: Node | null, selector: string): T | null {
  let el = elementOf(node);
  while (el && el !== root) {
    if (el.matches(selector)) return el as T;
    el = el.parentElement;
  }
  return null;
}

function pathOf(root: Node, node: Node): number[] | null {
  const path: number[] = [];
  let current: Node | null = node;
  while (current && current !== root) {
    const parent: Node | null = current.parentNode;
    if (!parent) return null;
    path.unshift(Array.prototype.indexOf.call(parent.childNodes, current) as number);
    current = parent;
  }
  return current === root ? path : null;
}

function nodeAt(root: Node, path: readonly number[]): Node | null {
  let node: Node | null = root;
  for (const index of path) {
    node = node?.childNodes[index] ?? null;
    if (!node) return null;
  }
  return node;
}

export function serializeRange(root: HTMLElement, range: Range | null): SerializedSelection | null {
  if (!range) return null;
  const start = pathOf(root, range.startContainer);
  const end = pathOf(root, range.endContainer);
  if (!start || !end) return null;
  return { start: { path: start, offset: range.startOffset }, end: { path: end, offset: range.endOffset } };
}

function clampOffset(node: Node, offset: number): number {
  const max = node.nodeType === Node.TEXT_NODE ? (node.nodeValue ?? '').length : node.childNodes.length;
  return Math.min(Math.max(0, offset), max);
}

export function deserializeRange(root: HTMLElement, selection: SerializedSelection | null): Range | null {
  if (!selection) return null;
  const startNode = nodeAt(root, selection.start.path);
  const endNode = nodeAt(root, selection.end.path);
  if (!startNode || !endNode) return null;
  const range = root.ownerDocument.createRange();
  try {
    range.setStart(startNode, clampOffset(startNode, selection.start.offset));
    range.setEnd(endNode, clampOffset(endNode, selection.end.offset));
  } catch {
    return null;
  }
  return range;
}

export function caretAtEnd(root: HTMLElement): Range {
  const range = root.ownerDocument.createRange();
  const last = root.lastElementChild;
  if (last && last.localName !== 'hr' && last.localName !== 'table') {
    range.selectNodeContents(last);
  } else {
    range.selectNodeContents(root);
  }
  range.collapse(false);
  return range;
}

/** Os blocos de texto que a seleção toca, só os mais internos (o `<li>`, não a `<ul>`). */
export function selectedBlocks(root: HTMLElement, range: Range): HTMLElement[] {
  const blocks = Array.from(root.querySelectorAll<HTMLElement>(TEXT_BLOCK_SELECTOR)).filter((el) =>
    range.intersectsNode(el),
  );
  const leaves = blocks.filter((el) => !blocks.some((other) => other !== el && el.contains(other)));
  if (leaves.length) return leaves;
  const own = closestIn<HTMLElement>(root, range.startContainer, TEXT_BLOCK_SELECTOR);
  return own ? [own] : [];
}

export function unwrapElement(el: Element): void {
  const parent = el.parentNode;
  if (!parent) return;
  while (el.firstChild) parent.insertBefore(el.firstChild, el);
  parent.removeChild(el);
}

/** Põe um nó no lugar da seleção (apagando o que estava selecionado) e deixa o cursor logo depois dele. */
export function insertInline(range: Range, node: Node): void {
  range.deleteContents();
  const last = node.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? node.lastChild : node;
  range.insertNode(node);
  if (last) {
    range.setStartAfter(last);
    range.collapse(true);
  }
  selectRange(range);
}

/** Blocos de texto que se partem em dois para um bloco entrar no meio (a citação com texto direto também). */
const SPLITTABLE = 'p,h1,h2,h3,h4,h5,h6,pre,address,blockquote';

function isEmptyBlock(el: Element): boolean {
  return !(el.textContent ?? '').replace(/[\s ​]/g, '') && !el.querySelector('img,video,audio,iframe,table,hr');
}

/**
 * Insere um bloco (tabela, linha, vídeo...) sem enfiá-lo dentro de um `<p>` — `<p>` não contém bloco, e o
 * navegador partiria o parágrafo ao reler o HTML. O parágrafo do cursor é dividido em dois, o bloco entra no meio,
 * e há sempre um parágrafo depois para continuar escrevendo.
 */
export function insertBlock(root: HTMLElement, range: Range, block: HTMLElement): void {
  const doc = root.ownerDocument;
  range.deleteContents();
  const host = closestIn<HTMLElement>(root, range.startContainer, SPLITTABLE);
  if (host && host.parentNode) {
    if (isEmptyBlock(host)) {
      host.parentNode.replaceChild(block, host);
    } else {
      const tail = doc.createRange();
      tail.setStart(range.startContainer, range.startOffset);
      tail.setEnd(host, host.childNodes.length);
      const rest = tail.extractContents();
      const after = host.cloneNode(false) as HTMLElement;
      after.appendChild(rest);
      host.after(block);
      if (!isEmptyBlock(after)) block.after(after);
      if (isEmptyBlock(host)) host.remove();
    }
  } else {
    range.insertNode(block);
  }
  let next = block.nextElementSibling;
  if (!next) {
    next = doc.createElement('p');
    next.appendChild(doc.createElement('br'));
    block.after(next);
  }
  const caret = doc.createRange();
  caret.selectNodeContents(next);
  caret.collapse(true);
  selectRange(caret);
}

/** Embrulha a seleção num elemento em linha (`<code>`, `<span style>`...). Vazia: o cursor entra no elemento. */
export function wrapSelection(range: Range, wrapper: HTMLElement): HTMLElement {
  if (range.collapsed) {
    wrapper.appendChild(wrapper.ownerDocument.createTextNode('​'));
    range.insertNode(wrapper);
    const caret = wrapper.ownerDocument.createRange();
    caret.setStart(wrapper.firstChild!, 1);
    caret.collapse(true);
    selectRange(caret);
    return wrapper;
  }
  wrapper.appendChild(range.extractContents());
  range.insertNode(wrapper);
  const selected = wrapper.ownerDocument.createRange();
  selected.selectNodeContents(wrapper);
  selectRange(selected);
  return wrapper;
}

/** Desfazer/refazer do editor. Digitação seguida vira um passo só. */
export class EditorHistory {
  private stack: Snapshot[] = [];
  private index = -1;
  private lastTyping = 0;
  readonly canUndo = signal(false);
  readonly canRedo = signal(false);

  private static readonly LIMIT = 200;
  private static readonly TYPING_WINDOW_MS = 1000;

  reset(snapshot: Snapshot): void {
    this.stack = [snapshot];
    this.index = 0;
    this.lastTyping = 0;
    this.sync();
  }

  get current(): Snapshot | null {
    return this.stack[this.index] ?? null;
  }

  /** O HTML do estado inicial — para saber se houve alteração. */
  get initialHtml(): string {
    return this.stack[0]?.html ?? '';
  }

  record(snapshot: Snapshot, typing = false): void {
    const top = this.current;
    if (top && top.html === snapshot.html) {
      top.selection = snapshot.selection;
      return;
    }
    const now = Date.now();
    const coalesce = typing && this.lastTyping > 0 && now - this.lastTyping < EditorHistory.TYPING_WINDOW_MS && this.index > 0;
    this.lastTyping = typing ? now : 0;
    this.stack = this.stack.slice(0, this.index + 1);
    if (coalesce) {
      this.stack[this.index] = snapshot;
    } else {
      this.stack.push(snapshot);
      if (this.stack.length > EditorHistory.LIMIT) this.stack.shift();
      this.index = this.stack.length - 1;
    }
    this.sync();
  }

  /** Fecha a "digitação em andamento": o próximo caractere abre um passo novo. */
  breakTyping(): void {
    this.lastTyping = 0;
  }

  updateSelection(selection: SerializedSelection | null): void {
    const top = this.current;
    if (top) top.selection = selection;
  }

  undo(): Snapshot | null {
    if (this.index <= 0) return null;
    this.index -= 1;
    this.lastTyping = 0;
    this.sync();
    return this.current;
  }

  redo(): Snapshot | null {
    if (this.index >= this.stack.length - 1) return null;
    this.index += 1;
    this.lastTyping = 0;
    this.sync();
    return this.current;
  }

  private sync(): void {
    this.canUndo.set(this.index > 0);
    this.canRedo.set(this.index < this.stack.length - 1);
  }
}
