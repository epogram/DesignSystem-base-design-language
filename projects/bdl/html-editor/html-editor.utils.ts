/**
 * Funções puras do editor HTML: texto ↔ HTML, contagem, formatação do código e realce de sintaxe.
 * Nada aqui toca no DOM da página: o que precisa de árvore usa um documento inerte (DOMParser),
 * onde `<img onerror>` não dispara e nada é baixado.
 */

/** Uma tag de HTML de verdade, pelo nome: "salário < 5 mil" e "use <nome> do cliente" seguem sendo texto. */
const HTML_TAG =
  /<\/?(?:p|div|span|section|article|aside|header|footer|main|nav|h[1-6]|ul|ol|li|dl|dt|dd|br|hr|strong|b|em|i|u|s|strike|del|ins|a|small|sub|sup|mark|blockquote|pre|code|figure|figcaption|img|table|thead|tbody|tfoot|tr|td|th|caption|font|video|audio|iframe|details|summary|address)(?:\s[^<>]*)?\/?>/i;

/** O valor já é HTML? (A descrição antiga pode ser texto puro.) */
export function looksLikeHtml(value: string): boolean {
  return HTML_TAG.test(value);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Texto puro em parágrafos: linha em branco separa parágrafo, quebra simples vira `<br>`. */
export function textToHtml(text: string): string {
  const trimmed = text.replace(/\r\n?/g, '\n').trim();
  if (!trimmed) return '';
  return trimmed
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

/** O que o editor carrega: HTML como está, texto puro convertido em parágrafos. */
export function toEditorHtml(value: string | null | undefined): string {
  const v = (value ?? '').trim();
  if (!v) return '';
  return looksLikeHtml(v) ? v : textToHtml(v);
}

export function parseHtml(html: string): HTMLElement {
  const doc = new DOMParser().parseFromString(`<!doctype html><body>${html}</body>`, 'text/html');
  return doc.body;
}

/** Elementos que separam palavras e linhas (para contar e para extrair texto). */
export const BLOCK_TAGS = new Set([
  'address', 'article', 'aside', 'blockquote', 'caption', 'dd', 'details', 'div', 'dl', 'dt',
  'figcaption', 'figure', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li',
  'main', 'nav', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'tbody', 'td', 'tfoot', 'th',
  'thead', 'tr', 'ul', 'colgroup', 'col',
]);

/** Elementos que contam como conteúdo mesmo sem texto. */
export const MEDIA_SELECTOR = 'img,video,audio,iframe,hr,table,embed,object';

/** O texto de um nó, com espaço onde há bloco ou `<br>` — senão "Título" + "Parágrafo" vira uma palavra só. */
export function nodeText(root: Node): string {
  const parts: string[] = [];
  const walk = (node: Node): void => {
    if (node.nodeType === Node.TEXT_NODE) {
      parts.push(node.nodeValue ?? '');
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = (node as Element).localName;
    if (tag === 'br') {
      parts.push('\n');
      return;
    }
    const block = BLOCK_TAGS.has(tag);
    if (block) parts.push('\n');
    node.childNodes.forEach(walk);
    if (block) parts.push('\n');
  };
  walk(root);
  return parts.join('').replace(/​/g, '');
}

export function htmlToText(html: string): string {
  if (!html) return '';
  if (typeof DOMParser === 'undefined') return html.replace(/<[^>]*>/g, ' ');
  return nodeText(parseHtml(html)).replace(/[ \t ]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
}

export interface TextStats {
  words: number;
  chars: number;
}

export function textStats(text: string): TextStats {
  const normalized = text.replace(/ /g, ' ');
  const words = normalized.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const chars = normalized.replace(/\n+/g, ' ').replace(/ {2,}/g, ' ').trim().length;
  return { words, chars };
}

/** Sem texto e sem mídia: o editor está vazio (`<p><br></p>` conta como vazio). */
export function hasContent(root: ParentNode): boolean {
  const text = (root.textContent ?? '').replace(/[\s ​]/g, '');
  return text.length > 0 || !!root.querySelector(MEDIA_SELECTOR);
}

// ── Formatação do código-fonte ────────────────────────────────────────────────

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
/** Blocos que ganham linha própria no código. Conteúdo em linha fica numa linha só: quebrar texto mudaria espaços. */
const LAYOUT_TAGS = new Set([...BLOCK_TAGS, 'video', 'audio', 'iframe', 'picture']);
const VERBATIM_TAGS = new Set(['pre', 'textarea', 'script', 'style']);

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function openTag(el: Element): string {
  const attrs = Array.from(el.attributes)
    .map((a) => (a.value === '' && a.name !== 'alt' ? ` ${a.name}` : ` ${a.name}="${escapeAttr(a.value)}"`))
    .join('');
  return `<${el.localName}${attrs}>`;
}

/** Serialização de um trecho em linha, como o navegador faria. */
function inlineHtml(nodes: readonly Node[]): string {
  const holder = document.createElement('div');
  nodes.forEach((n) => holder.appendChild(n.cloneNode(true)));
  return holder.innerHTML;
}

function hasLayoutChild(el: Element): boolean {
  return Array.from(el.children).some((c) => LAYOUT_TAGS.has(c.localName));
}

/**
 * Indenta o HTML: cada bloco na sua linha, o conteúdo em linha intacto. Espaço entre blocos não aparece na
 * página, então o resultado mostra o mesmo que a entrada.
 */
export function formatHtml(html: string): string {
  if (!html.trim() || typeof DOMParser === 'undefined') return html.trim();
  const root = parseHtml(html);
  const lines: string[] = [];
  const pad = (depth: number): string => '  '.repeat(depth);

  const emitChildren = (parent: Node, depth: number): void => {
    let run: Node[] = [];
    const flush = (): void => {
      if (!run.length) return;
      const text = inlineHtml(run).replace(/\s+/g, (s) => (s.includes(' ') ? s : ' ')).trim();
      if (text) lines.push(pad(depth) + text);
      run = [];
    };
    parent.childNodes.forEach((child) => {
      if (child.nodeType === Node.ELEMENT_NODE && LAYOUT_TAGS.has((child as Element).localName)) {
        flush();
        emitElement(child as Element, depth);
      } else if (child.nodeType === Node.TEXT_NODE || child.nodeType === Node.ELEMENT_NODE) {
        run.push(child);
      }
    });
    flush();
  };

  const emitElement = (el: Element, depth: number): void => {
    const tag = el.localName;
    if (VOID_TAGS.has(tag)) {
      lines.push(pad(depth) + openTag(el));
      return;
    }
    if (VERBATIM_TAGS.has(tag)) {
      lines.push(pad(depth) + el.outerHTML);
      return;
    }
    if (!hasLayoutChild(el)) {
      lines.push(pad(depth) + openTag(el) + el.innerHTML.trim() + `</${tag}>`);
      return;
    }
    lines.push(pad(depth) + openTag(el));
    emitChildren(el, depth + 1);
    lines.push(pad(depth) + `</${tag}>`);
  };

  emitChildren(root, 0);
  return lines.join('\n');
}

// ── Realce de sintaxe ─────────────────────────────────────────────────────────

const TOKEN =
  /(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)(\s*\/?>)|(&[#\w]+;)/g;
const ATTR = /(\s+)([^\s"'<>/=]+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;

function span(cls: string, text: string): string {
  return `<span class="bdl-he-code__${cls}">${escapeHtml(text)}</span>`;
}

/**
 * O código colorido, como HTML de `<span class>`: comentário, tag, atributo, valor e entidade. Todo
 * pedaço passa por `escapeHtml` — o resultado nunca é o HTML do usuário, só o desenho dele.
 */
export function highlightHtml(source: string): string {
  let out = '';
  let last = 0;
  source.replace(TOKEN, (match, comment, open, name, attrs, close, entity, offset: number) => {
    out += escapeHtml(source.slice(last, offset));
    if (comment) {
      out += span('comment', comment);
    } else if (entity) {
      out += span('entity', entity);
    } else {
      out += span('punct', open) + span('tag', name);
      out += (attrs as string).replace(ATTR, (_m, space: string, attr: string, eq?: string, value?: string) => {
        let piece = escapeHtml(space) + span('attr', attr);
        if (eq) piece += span('punct', eq.trim() ? eq : '=') + span('value', value ?? '');
        return piece;
      });
      out += span('punct', close);
    }
    last = offset + match.length;
    return match;
  });
  out += escapeHtml(source.slice(last));
  // A última linha vazia do textarea precisa existir no desenho, senão o cursor fica abaixo do realce.
  return out.endsWith('\n') ? out + ' ' : out;
}

let idCounter = 0;
/** Ids únicos por instância: dois editores na mesma página não podem repetir `id`. */
export function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/** Tamanho legível: 12 KB, 1,4 MB. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

export function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
