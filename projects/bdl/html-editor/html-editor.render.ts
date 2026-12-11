import { parseHtml } from './html-editor.utils';

/**
 * A formatação do editor na página pública.
 *
 * O texto é mostrado com `[innerHTML]`, pelo sanitizador do Angular — e ele apaga TODO atributo `style`. Era isso
 * que fazia cor, fonte, tamanho, alinhamento, recuo e borda de tabela sumirem fora do editor. O sanitizador continua
 * sendo o filtro (tags, atributos, endereços); daqui só voltam declarações de uma lista fechada, aplicadas pelo
 * DOM depois da renderização (`style.setProperty` não executa nada):
 *
 *   1. `extractInlineStyles` tira cada `style` e marca o elemento com uma classe `bdl-rs-N` (classe passa no filtro);
 *   2. o Angular sanitiza e desenha;
 *   3. `applyInlineStyles` acha as marcas, devolve só as declarações permitidas e apaga a marca.
 *
 * Fora da lista: posição, camadas, transformação e qualquer `url(...)` — o que cobriria a página ou buscaria
 * endereço de fora no navegador do visitante.
 */

const ALLOWED_PROPS = new Set([
  'color', 'background-color', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-decoration',
  'text-decoration-line', 'text-decoration-color', 'text-decoration-style', 'text-align', 'line-height',
  'letter-spacing', 'text-indent', 'vertical-align', 'list-style-type', 'white-space',
  'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-width', 'border-style',
  'border-color', 'border-collapse', 'border-spacing', 'border-radius',
  'width', 'height', 'max-width', 'min-width', 'max-height', 'float', 'clear', 'display', 'aspect-ratio',
]);
const ALLOWED_DISPLAY = new Set(['block', 'inline', 'inline-block', 'table', 'table-cell', 'table-row', 'list-item']);
const BAD_VALUE = /url\s*\(|expression|javascript:|\\|<|>|@import|var\s*\(|attr\s*\(/i;
const MARK = 'bdl-rs-';

export interface RichHtml {
  readonly html: string;
  readonly styles: readonly (readonly [string, string, string][])[];
}

function allowedDeclarations(style: string): [string, string, string][] {
  const out: [string, string, string][] = [];
  for (const raw of style.split(';')) {
    const i = raw.indexOf(':');
    if (i <= 0) continue;
    const prop = raw.slice(0, i).trim().toLowerCase();
    let value = raw.slice(i + 1).trim();
    let priority = '';
    if (/!important$/i.test(value)) {
      priority = 'important';
      value = value.replace(/!important$/i, '').trim();
    }
    if (!value || !ALLOWED_PROPS.has(prop) || BAD_VALUE.test(value)) continue;
    if (prop === 'display' && !ALLOWED_DISPLAY.has(value.toLowerCase())) continue;
    out.push([prop, value, priority]);
  }
  return out;
}

export function extractInlineStyles(html: string): RichHtml {
  if (!html || !html.includes('style') || typeof DOMParser === 'undefined') return { html, styles: [] };
  const body = parseHtml(html);
  const styles: [string, string, string][][] = [];
  body.querySelectorAll('[style]').forEach((el) => {
    const declarations = allowedDeclarations(el.getAttribute('style') ?? '');
    el.removeAttribute('style');
    if (!declarations.length) return;
    el.classList.add(MARK + styles.length);
    styles.push(declarations);
  });
  return { html: body.innerHTML, styles };
}

// ── Cor que não se lê ───────────────────────────────────────────────────────────────────────────────────────
//
// Texto colado de um site escuro chega com `color: rgb(255, 255, 255)`: na gaveta branca do Saiba Mais ele some (o
// caso da notícia do Warren Buffett, 2026-12-04). O mesmo vale ao contrário, preto colado visto no tema escuro.
// Depois de reaplicar os estilos, cada cor de texto é medida contra o fundo que está de fato atrás dela; abaixo do
// contraste AA (4,5:1) a cor sai e o texto usa a do tema. O fundo translúcido que veio junto (`rgba(255,255,255,.1)`)
// sai também. A cor escolhida que se lê, como um título azul, fica.

const MIN_CONTRAST = 4.5;

interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

/** `rgb()`/`rgba()` e `color(srgb …)` (o que `getComputedStyle` devolve); outro formato, `null`. */
function parseColor(value: string): Rgba | null {
  const rgb = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
  if (rgb) {
    const a = rgb[4] === undefined ? 1 : rgb[4].endsWith('%') ? parseFloat(rgb[4]) / 100 : parseFloat(rgb[4]);
    return { r: +rgb[1], g: +rgb[2], b: +rgb[3], a };
  }
  const srgb = value.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/i);
  if (srgb) {
    const a = srgb[4] === undefined ? 1 : srgb[4].endsWith('%') ? parseFloat(srgb[4]) / 100 : parseFloat(srgb[4]);
    return { r: +srgb[1] * 255, g: +srgb[2] * 255, b: +srgb[3] * 255, a };
  }
  return null;
}

function luminance({ r, g, b }: Rgba): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: Rgba, b: Rgba): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** O primeiro fundo quase opaco do elemento para cima (o translúcido deixa ver o de trás); sem nenhum, branco. */
function backgroundBehind(el: HTMLElement): Rgba {
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    const bg = parseColor(getComputedStyle(node).backgroundColor);
    if (bg && bg.a >= 0.5) return bg;
  }
  return { r: 255, g: 255, b: 255, a: 1 };
}

export function dropUnreadableColors(root: HTMLElement): void {
  if (typeof getComputedStyle === 'undefined') return;
  root.querySelectorAll<HTMLElement>('[style]').forEach((el) => {
    if (!el.style.color) return;
    const fg = parseColor(getComputedStyle(el).color);
    if (!fg || contrast(fg, backgroundBehind(el)) >= MIN_CONTRAST) return;
    el.style.removeProperty('color');
    const ownBg = parseColor(el.style.backgroundColor);
    if (ownBg && ownBg.a < 0.5) el.style.removeProperty('background-color');
  });
}

export function applyInlineStyles(root: HTMLElement, styles: RichHtml['styles']): void {
  if (!styles.length) return;
  root.querySelectorAll<HTMLElement>(`[class*="${MARK}"]`).forEach((el) => {
    const mark = Array.from(el.classList).find((c) => c.startsWith(MARK));
    if (!mark) return;
    const declarations = styles[Number(mark.slice(MARK.length))];
    el.classList.remove(mark);
    if (!el.classList.length) el.removeAttribute('class');
    declarations?.forEach(([prop, value, priority]) => el.style.setProperty(prop, value, priority));
  });
}
