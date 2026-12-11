import { parseHtml } from './html-editor.utils';

/**
 * Limpeza do HTML que entra no editor (carregar, colar, soltar, código-fonte, "Elemento HTML") e do que sai dele.
 *
 * O editor é uma área `contenteditable` DENTRO da página: `innerHTML` com `<img onerror>` rodaria no navegador de
 * quem abre o editor — e o HTML gravado foi escrito por outra pessoa da empresa. Por isso tudo passa aqui antes
 * de virar DOM. A análise usa um documento inerte (DOMParser): nada roda e nada é baixado enquanto se limpa.
 *
 * Isto NÃO é o filtro da página pública: quem mostra a descrição ao visitante continua passando pelo sanitizador
 * do Angular (ver `html-editor.render.ts`).
 */

/** Saem inteiros, com o conteúdo. */
const DROP_TAGS = new Set([
  'script', 'style', 'link', 'meta', 'base', 'title', 'head', 'object', 'embed', 'applet', 'frame', 'frameset',
  'noscript', 'template', 'svg', 'math', 'form', 'input', 'textarea', 'select', 'button', 'option', 'optgroup',
  'datalist', 'output', 'portal', 'param', 'dialog', 'canvas', 'slot',
]);

/** Saem, mas o conteúdo fica (moldura de documento colado e tags do Word como `<o:p>`). */
const UNWRAP_TAGS = new Set(['html', 'body', 'font-face']);

const URL_ATTRS = new Set(['href', 'src', 'poster', 'cite', 'background', 'xlink:href', 'longdesc', 'action', 'data']);
const DROP_ATTRS = new Set(['srcdoc', 'formaction', 'ping', 'http-equiv', 'contenteditable', 'autofocus', 'nonce']);
/** Declarações que tiram o conteúdo da caixa dele (cobrir a tela, carregar endereço de fora). */
const DROP_STYLE_PROPS = new Set(['position', 'z-index', 'top', 'right', 'bottom', 'left', 'inset', 'behavior', '-moz-binding']);
const BAD_STYLE_VALUE = /expression\s*\(|javascript:|url\s*\(|@import|\\/i;

const SAFE_DATA_MEDIA = /^data:(?:image\/(?:png|jpe?g|gif|webp|avif|bmp)|video\/[\w.+-]+|audio\/[\w.+-]+);/i;

function cleanUrl(value: string): string {
  // Espaço e caractere de controle no meio do esquema ("java\nscript:") enganam um teste ingênuo.
  return value.replace(/[\u0000- \u007F-\u009F]/g, '');
}

/** O endereço pode ficar? `javascript:` e `data:` que não seja mídia saem. */
export function isSafeUrl(value: string, attr: string, el: Element): boolean {
  const url = cleanUrl(value).toLowerCase();
  if (!url) return true;
  if (/^(?:https?:|mailto:|tel:|#|\/|\.\/|\.\.\/|\?)/.test(url)) return true;
  if (url.startsWith('data:')) {
    if (SAFE_DATA_MEDIA.test(url)) return true;
    // Anexo embutido ("Inserir arquivo"): link com `download` baixa, não navega.
    return attr === 'href' && el.hasAttribute('download') && !/^data:(?:text\/html|image\/svg|application\/xhtml)/.test(url);
  }
  // Sem esquema ("www.site.com", "pagina.html"): é caminho relativo.
  return !/^[a-z][a-z0-9+.-]*:/.test(url);
}

export function cleanStyle(style: string): string {
  return style
    .split(';')
    .map((d) => d.trim())
    .filter((d) => {
      const i = d.indexOf(':');
      if (i <= 0) return false;
      const prop = d.slice(0, i).trim().toLowerCase();
      const value = d.slice(i + 1);
      // `mso-*` é ruído do Word colado; a tela não usa nenhum.
      return !DROP_STYLE_PROPS.has(prop) && !prop.startsWith('mso-') && !BAD_STYLE_VALUE.test(value);
    })
    .join('; ');
}

function isSafeIframe(el: Element): boolean {
  const src = cleanUrl(el.getAttribute('src') ?? '');
  if (!/^https:\/\//i.test(src)) return false;
  try {
    // Mesma origem + allow-scripts + allow-same-origin deixaria o quadro tirar o próprio sandbox.
    return new URL(src).origin !== window.location.origin;
  } catch {
    return false;
  }
}

function unwrap(el: Element): void {
  const parent = el.parentNode;
  if (!parent) return;
  while (el.firstChild) parent.insertBefore(el.firstChild, el);
  parent.removeChild(el);
}

function cleanElement(el: Element): void {
  for (const attr of Array.from(el.attributes)) {
    const name = attr.name.toLowerCase();
    if (name.startsWith('on') || DROP_ATTRS.has(name) || name.startsWith('xmlns')) {
      el.removeAttribute(attr.name);
    } else if (URL_ATTRS.has(name) && !isSafeUrl(attr.value, name, el)) {
      el.removeAttribute(attr.name);
    } else if (name === 'style') {
      const style = cleanStyle(attr.value);
      if (style) el.setAttribute('style', style);
      else el.removeAttribute('style');
    } else if (name === 'class') {
      // Classe do Word (MsoNormal...) e as marcas internas do editor não vão para o HTML.
      const classes = attr.value.split(/\s+/).filter((c) => c && !/^mso/i.test(c) && !c.startsWith('bdl-he-'));
      if (classes.length) el.setAttribute('class', classes.join(' '));
      else el.removeAttribute('class');
    }
  }
  if (el.localName === 'a' && el.getAttribute('target') === '_blank') {
    el.setAttribute('rel', 'noopener noreferrer');
  }
  if (el.localName === 'iframe') {
    el.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-presentation');
    el.setAttribute('loading', 'lazy');
    el.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  }
}

function cleanTree(parent: Node): void {
  for (const node of Array.from(parent.childNodes)) {
    if (node.nodeType === Node.COMMENT_NODE || node.nodeType === Node.PROCESSING_INSTRUCTION_NODE) {
      parent.removeChild(node);
      continue;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) continue;
    const el = node as Element;
    const tag = el.localName.toLowerCase();
    if (DROP_TAGS.has(tag) || (tag === 'iframe' && !isSafeIframe(el))) {
      parent.removeChild(el);
      continue;
    }
    if (UNWRAP_TAGS.has(tag) || tag.includes(':')) {
      cleanTree(el);
      unwrap(el);
      continue;
    }
    cleanElement(el);
    cleanTree(el);
  }
}

/** O HTML pronto para virar DOM do editor. */
export function sanitizeEditorHtml(html: string): string {
  if (!html) return '';
  const body = parseHtml(html);
  cleanTree(body);
  return body.innerHTML;
}

/** HTML colado de outra página, do Word ou do Google Docs: só o trecho copiado, sem a moldura. */
export function cleanPastedHtml(html: string): string {
  const start = html.indexOf('<!--StartFragment-->');
  const end = html.indexOf('<!--EndFragment-->');
  const fragment = start >= 0 && end > start ? html.slice(start + 20, end) : html;
  const body = parseHtml(fragment);
  // O Google Docs embrulha tudo num <b style="font-weight:normal"> — que não é negrito.
  body.querySelectorAll('b[id^="docs-internal-guid"]').forEach((b) => unwrap(b));
  cleanTree(body);
  return body.innerHTML;
}
