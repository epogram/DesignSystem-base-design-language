import { tr } from '@epogram/bdl';
/** Listas fixas do editor: estilos, fontes, tamanhos, cores, espaçamentos, caracteres e modelos. */

export interface NamedValue {
  readonly value: string;
  readonly label: string;
}

/** "Parágrafo": o tipo de bloco. */
export const BLOCK_STYLES: readonly NamedValue[] = [
  { value: 'p', get label() { return tr('editor.paragraph'); } },
  { value: 'h1', get label() { return tr('editor.dHeading1'); } },
  { value: 'h2', get label() { return tr('editor.dHeading2'); } },
  { value: 'h3', get label() { return tr('editor.dHeading3'); } },
  { value: 'h4', get label() { return tr('editor.dHeading4'); } },
  { value: 'h5', get label() { return tr('editor.dHeading5'); } },
  { value: 'h6', get label() { return tr('editor.dHeading6'); } },
  { value: 'pre', get label() { return tr('editor.preformatted'); } },
  { value: 'blockquote', get label() { return tr('editor.quote'); } },
  { value: 'div', label: 'Div' },
  { value: 'address', get label() { return tr('editor.dAddress'); } },
];

export const HEADINGS: readonly NamedValue[] = BLOCK_STYLES.filter((s) => /^h\d$/.test(s.value));

/** Fontes carregadas pelo app (Roboto, Inter, Plus Jakarta Sans, Roboto Mono) e as seguras do sistema. */
export const FONTS: readonly NamedValue[] = [
  { value: '', get label() { return tr('editor.default'); } },
  { value: 'Arial, Helvetica, sans-serif', label: 'Arial' },
  { value: 'Roboto, Arial, sans-serif', label: 'Roboto' },
  { value: 'Inter, Arial, sans-serif', label: 'Inter' },
  { value: "'Plus Jakarta Sans', Arial, sans-serif", label: 'Plus Jakarta Sans' },
  { value: 'Verdana, Geneva, sans-serif', label: 'Verdana' },
  { value: 'Tahoma, Geneva, sans-serif', label: 'Tahoma' },
  { value: "'Trebuchet MS', Helvetica, sans-serif", label: 'Trebuchet MS' },
  { value: 'Georgia, serif', label: 'Georgia' },
  { value: "'Times New Roman', Times, serif", label: 'Times New Roman' },
  { value: "'Courier New', Courier, monospace", label: 'Courier New' },
  { value: "'Roboto Mono', monospace", label: 'Roboto Mono' },
];

export const FONT_SIZES: readonly number[] = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 60, 72];

export const LINE_HEIGHTS: readonly NamedValue[] = [
  { value: '1', get label() { return tr('editor.dSingle10'); } },
  { value: '1.15', get label() { return tr('editor.d115'); } },
  { value: '1.5', get label() { return tr('editor.d15'); } },
  { value: '2', get label() { return tr('editor.dDouble20'); } },
];

export const BULLET_STYLES: readonly NamedValue[] = [
  { value: 'disc', get label() { return tr('editor.dFilledCircle'); } },
  { value: 'circle', get label() { return tr('editor.dHollowCircle'); } },
  { value: 'square', get label() { return tr('editor.dSquare'); } },
];

export const NUMBER_STYLES: readonly NamedValue[] = [
  { value: 'decimal', label: '1, 2, 3' },
  { value: 'lower-alpha', label: 'a, b, c' },
  { value: 'upper-alpha', label: 'A, B, C' },
  { value: 'lower-roman', label: 'i, ii, iii' },
  { value: 'upper-roman', label: 'I, II, III' },
  { value: 'lower-greek', label: 'α, β, γ' },
];

export interface Swatch {
  readonly color: string;
  readonly name: string;
}

/** Paleta 8 × 5: neutros, fortes, escuros, claros e muito claros (os claros servem de marca-texto). */
export const PALETTE: readonly Swatch[] = [
  { color: '#000000', get name() { return tr('editor.dBlack'); } },
  { color: '#333333', get name() { return tr('editor.dGraphite'); } },
  { color: '#5e5e5e', get name() { return tr('editor.dDarkGray'); } },
  { color: '#757575', get name() { return tr('editor.dGray'); } },
  { color: '#afafaf', get name() { return tr('editor.dMediumGray'); } },
  { color: '#e2e2e2', get name() { return tr('editor.dLightGray'); } },
  { color: '#f3f3f3', get name() { return tr('editor.dIce'); } },
  { color: '#ffffff', get name() { return tr('editor.dWhite'); } },
  { color: '#de1135', get name() { return tr('editor.dRed'); } },
  { color: '#c54600', get name() { return tr('editor.dOrange'); } },
  { color: '#9f6402', get name() { return tr('editor.dGold'); } },
  { color: '#0e8345', get name() { return tr('editor.dGreen'); } },
  { color: '#007f8c', get name() { return tr('editor.dTeal'); } },
  { color: '#276ef1', get name() { return tr('editor.dBlue'); } },
  { color: '#944de7', get name() { return tr('editor.dPurple'); } },
  { color: '#ca26a5', get name() { return tr('editor.dMagenta'); } },
  { color: '#bb032a', get name() { return tr('editor.dDarkRed'); } },
  { color: '#a33b04', get name() { return tr('editor.dDarkOrange'); } },
  { color: '#845201', get name() { return tr('editor.dMustard'); } },
  { color: '#166c3b', get name() { return tr('editor.dDarkGreen'); } },
  { color: '#016974', get name() { return tr('editor.dDarkTeal'); } },
  { color: '#175bcc', get name() { return tr('editor.dDarkBlue'); } },
  { color: '#7c3ec3', get name() { return tr('editor.dDarkPurple'); } },
  { color: '#a91a90', get name() { return tr('editor.dDarkMagenta'); } },
  { color: '#ffc4bc', get name() { return tr('editor.dLightRed'); } },
  { color: '#ffd0b5', get name() { return tr('editor.dLightOrange'); } },
  { color: '#ffe58a', get name() { return tr('editor.dLightYellow'); } },
  { color: '#b9e3c4', get name() { return tr('editor.dLightGreen'); } },
  { color: '#b2ebf2', get name() { return tr('editor.dLightCyan'); } },
  { color: '#c3d7fd', get name() { return tr('editor.dLightBlue'); } },
  { color: '#e1caff', get name() { return tr('editor.dLilac'); } },
  { color: '#fbc6ee', get name() { return tr('editor.dPink'); } },
  { color: '#fff0ee', get name() { return tr('editor.dVeryLightRed'); } },
  { color: '#fff0e9', get name() { return tr('editor.dVeryLightOrange'); } },
  { color: '#fdf2dc', get name() { return tr('editor.dVeryLightYellow'); } },
  { color: '#eaf6ed', get name() { return tr('editor.dVeryLightGreen'); } },
  { color: '#e2f8fb', get name() { return tr('editor.dVeryLightCyan'); } },
  { color: '#eff4fe', get name() { return tr('editor.dVeryLightBlue'); } },
  { color: '#f9f1ff', get name() { return tr('editor.dVeryLightLilac'); } },
  { color: '#feeff9', get name() { return tr('editor.dVeryLightPink'); } },
];
export const PALETTE_COLUMNS = 8;

export const DEFAULT_TEXT_COLOR = '#276ef1';
export const DEFAULT_HIGHLIGHT_COLOR = '#ffe58a';

/** "Formatos": estilos prontos, aplicados com `style` em linha para valerem também fora do editor. */
export interface FormatPreset {
  readonly id: string;
  readonly label: string;
  /** Bloco: o tipo do bloco e o estilo dele. Em linha: o elemento que embrulha a seleção. */
  readonly kind: 'block' | 'inline';
  readonly tag: string;
  readonly style?: string;
}

export const FORMAT_PRESETS: readonly FormatPreset[] = [
  { id: 'accent-heading', get label() { return tr('editor.dHighlightedHeading'); }, kind: 'block', tag: 'h2', style: 'border-left: 4px solid #276ef1; padding-left: 12px;' },
  { id: 'callout', get label() { return tr('editor.dNoticeBox'); }, kind: 'block', tag: 'div', style: 'background-color: #eff4fe; border-left: 4px solid #276ef1; border-radius: 8px; padding: 12px 16px;' },
  { id: 'lead', get label() { return tr('editor.dLeadText'); }, kind: 'block', tag: 'p', style: 'font-size: 18px; line-height: 1.6;' },
  { id: 'note', get label() { return tr('editor.dFootnote'); }, kind: 'block', tag: 'p', style: 'font-size: 12px; color: #5e5e5e;' },
  { id: 'mark', get label() { return tr('editor.dHighlighter'); }, kind: 'inline', tag: 'mark' },
  { id: 'small', get label() { return tr('editor.dSmallText'); }, kind: 'inline', tag: 'small' },
  { id: 'kbd', get label() { return tr('editor.dKey'); }, kind: 'inline', tag: 'kbd' },
];

export interface CharGroup {
  readonly id: string;
  readonly label: string;
  readonly chars: readonly (readonly [string, string])[];
}

/** Caracteres especiais: [caractere, nome]. O nome é o que o leitor de tela anuncia e o que a busca procura. */
export const SPECIAL_CHARS: readonly CharGroup[] = [
  {
    id: 'currency',
    get label() { return tr('editor.dCurrencies'); },
    chars: [
      ['R$', 'editor.char.real'], ['$', 'editor.char.dolar'], ['€', 'editor.char.euro'], ['£', 'editor.char.libra'], ['¥', 'editor.char.iene'], ['₹', 'editor.char.rupia'], ['₿', 'editor.char.bitcoin'],
      ['¢', 'editor.char.centavo'], ['₩', 'editor.char.won'], ['₽', 'editor.char.rublo'], ['₺', 'editor.char.liraTurca'], ['₱', 'editor.char.pesoFilipino'],
    ],
  },
  {
    id: 'text',
    get label() { return tr('editor.dText'); },
    chars: [
      ['©', 'editor.char.copyright'], ['®', 'editor.char.marcaRegistrada'], ['™', 'editor.char.marcaComercial'], ['§', 'editor.char.paragrafoSecao'],
      ['¶', 'editor.char.pilcrow'], ['†', 'editor.char.adaga'], ['‡', 'editor.char.adagaDupla'], ['•', 'editor.char.marcador'], ['·', 'editor.char.pontoMedio'],
      ['…', 'editor.char.reticencias'], ['–', 'editor.char.meiaRisca'], ['—', 'editor.char.travessao'], ['«', 'editor.char.aspasAngularesDeAbertura'],
      ['»', 'editor.char.aspasAngularesDeFechamento'], ['“', 'editor.char.aspasDeAbertura'], ['”', 'editor.char.aspasDeFechamento'],
      ['‘', 'editor.char.aspaSimplesDeAbertura'], ['’', 'editor.char.aspaSimplesDeFechamento'], ['¿', 'editor.char.interrogacaoInvertida'],
      ['¡', 'editor.char.exclamacaoInvertida'], ['º', 'editor.char.ordinalMasculino'], ['ª', 'editor.char.ordinalFeminino'], ['°', 'editor.char.grau'],
      ['№', 'editor.char.numeral'],
    ],
  },
  {
    id: 'math',
    get label() { return tr('editor.dMath'); },
    chars: [
      ['±', 'editor.char.maisOuMenos'], ['×', 'editor.char.multiplicacao'], ['÷', 'editor.char.divisao'], ['≠', 'editor.char.diferente'], ['≈', 'editor.char.aproximadamente'],
      ['≤', 'editor.char.menorOuIgual'], ['≥', 'editor.char.maiorOuIgual'], ['∞', 'editor.char.infinito'], ['√', 'editor.char.raizQuadrada'], ['∑', 'editor.char.somatorio'],
      ['∏', 'editor.char.produtorio'], ['∫', 'editor.char.integral'], ['∂', 'editor.char.derivadaParcial'], ['∆', 'editor.char.delta'], ['π', 'editor.char.pi'], ['‰', 'editor.char.porMil'],
      ['½', 'editor.char.umMeio'], ['⅓', 'editor.char.umTerco'], ['¼', 'editor.char.umQuarto'], ['¾', 'editor.char.tresQuartos'], ['²', 'editor.char.aoQuadrado'],
      ['³', 'editor.char.aoCubo'], ['∈', 'editor.char.pertence'], ['∅', 'editor.char.conjuntoVazio'],
    ],
  },
  {
    id: 'arrows',
    get label() { return tr('editor.dArrows'); },
    chars: [
      ['←', 'editor.char.setaParaAEsquerda'], ['→', 'editor.char.setaParaADireita'], ['↑', 'editor.char.setaParaCima'], ['↓', 'editor.char.setaParaBaixo'],
      ['↔', 'editor.char.setaDuplaHorizontal'], ['↕', 'editor.char.setaDuplaVertical'], ['⇐', 'editor.char.setaDuplaParaAEsquerda'],
      ['⇒', 'editor.char.setaDuplaParaADireita'], ['⇔', 'editor.char.equivalencia'], ['↩', 'editor.char.retorno'], ['↪', 'editor.char.avanco'], ['➜', 'editor.char.setaGrossa'],
    ],
  },
  {
    id: 'symbols',
    get label() { return tr('editor.dSymbols'); },
    chars: [
      ['✓', 'editor.char.visto'], ['✔', 'editor.char.vistoGrosso'], ['✗', 'editor.char.xis'], ['★', 'editor.char.estrelaCheia'], ['☆', 'editor.char.estrelaVazia'],
      ['♥', 'editor.char.coracao'], ['☎', 'editor.char.telefone'], ['✉', 'editor.char.envelope'], ['⚠', 'editor.char.atencao'], ['☀', 'editor.char.sol'], ['☁', 'editor.char.nuvem'],
      ['♪', 'editor.char.notaMusical'], ['☐', 'editor.char.caixaVazia'], ['☑', 'editor.char.caixaMarcada'], ['◆', 'editor.char.losango'], ['●', 'editor.char.circuloCheio'],
      ['○', 'editor.char.circuloVazio'], ['■', 'editor.char.quadradoCheio'], ['□', 'editor.char.quadradoVazio'], ['▲', 'editor.char.triangulo'],
    ],
  },
  {
    id: 'greek',
    get label() { return tr('editor.dGreek'); },
    chars: [
      ['α', 'editor.char.alfa'], ['β', 'editor.char.beta'], ['γ', 'editor.char.gama'], ['δ', 'editor.char.deltaMinusculo'], ['ε', 'editor.char.epsilon'], ['θ', 'editor.char.teta'],
      ['λ', 'editor.char.lambda'], ['μ', 'editor.char.mi'], ['σ', 'editor.char.sigma'], ['φ', 'editor.char.fi'], ['ψ', 'editor.char.psi'], ['ω', 'editor.char.omega'], ['Ω', 'editor.char.omegaMaiusculo'],
      ['Σ', 'editor.char.sigmaMaiusculo'], ['Φ', 'editor.char.fiMaiusculo'], ['Γ', 'editor.char.gamaMaiusculo'],
    ],
  },
];

export interface HtmlSnippet {
  readonly id: string;
  readonly label: string;
  readonly html: string;
}

/** Modelos do "Elemento HTML": estrutura pronta para editar, sem script. */
export const HTML_SNIPPETS: readonly HtmlSnippet[] = [
  { id: 'section', get label() { return tr('editor.dSectionWithHeading'); }, get html() { return tr('editor.snippet.section'); } },
  { id: 'details', get label() { return tr('editor.dCollapsibleBlock'); }, get html() { return tr('editor.snippet.details'); } },
  {
    id: 'callout',
    get label() { return tr('editor.dHighlightBox'); },
    get html() { return tr('editor.snippet.callout'); },
  },
  {
    id: 'figure',
    get label() { return tr('editor.dFigureWithCaption'); },
    get html() { return tr('editor.snippet.figure'); },
  },
  {
    id: 'button-link',
    get label() { return tr('editor.dButtonStyleLink'); },
    get html() { return tr('editor.snippet.buttonLink'); },
  },
  { id: 'definition', get label() { return tr('editor.dDefinitionList'); }, get html() { return tr('editor.snippet.definition'); } },
  { id: 'div', get label() { return tr('editor.dEmptyDiv'); }, get html() { return tr('editor.snippet.div'); } },
];
