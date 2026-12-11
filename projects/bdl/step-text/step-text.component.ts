import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  computed,
  input,
  viewChild,
} from '@angular/core';
import { applyInlineStyles, dropUnreadableColors, extractInlineStyles } from '@epogram/bdl/html-editor';

/**
 * StepText — etapa que renderiza HTML (cópia BDL de @shared/.../step-text-html). Estilo --bdl-*.
 * Seletor bdl-step-text.
 *
 * O HTML passa pelo sanitizador do Angular — e NÃO por `bypassSecurityTrustHtml`. Quem escreve esse
 * texto é um membro da empresa (a descrição do programa, o campo "Conteúdo (HTML)" do builder), e quem
 * lê é qualquer pessoa na Watch pública, sem sessão: sem o filtro, um `<img onerror>` num programa
 * rodaria no navegador de todo visitante. O sanitizador tira `<script>`, `on*=` e `javascript:`, e
 * mantém o que um texto de vaga usa (títulos, parágrafos, listas, links, `class`).
 *
 * O sanitizador também apaga todo `style` — e com ele a cor, a fonte, o tamanho, o alinhamento e as bordas
 * que o editor HTML grava. Esses voltam depois do desenho, só de uma lista fechada de propriedades
 * (`html-editor.render.ts`): nada de posição, camada ou `url(...)`.
 */
@Component({
  selector: 'bdl-step-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<div #box class="bdl-step-text" [innerHTML]="rich().html"></div>`,
  styles: `
    bdl-step-text .bdl-step-text {
      line-height: 1.7;
      font: var(--bdl-font-ParagraphMedium);
      color: var(--bdl-content-primary);
      overflow-wrap: break-word;
    }
    /* Títulos do conteúdo (texto de vaga colado em HTML, por exemplo): o tamanho do navegador (h1 = 2em) estoura a
       gaveta e a entrelinha herdada deixa duas linhas do título se sobrepondo. */
    bdl-step-text .bdl-step-text :is(h1, h2, h3, h4) { margin: var(--bdl-sizing-scale600) 0 var(--bdl-sizing-scale300); color: var(--bdl-content-primary); line-height: 1.3; }
    bdl-step-text .bdl-step-text h1 { font-size: 1.5rem; }
    bdl-step-text .bdl-step-text h2 { font-size: 1.25rem; }
    bdl-step-text .bdl-step-text h3 { font-size: 1.125rem; }
    bdl-step-text .bdl-step-text h4 { font-size: 1rem; }
    bdl-step-text .bdl-step-text p { margin: 0 0 var(--bdl-sizing-scale400); }
    bdl-step-text .bdl-step-text ul, bdl-step-text .bdl-step-text ol { padding-left: var(--bdl-sizing-scale800); margin-bottom: var(--bdl-sizing-scale400); }
    bdl-step-text .bdl-step-text li { margin-bottom: var(--bdl-sizing-scale100); }
    bdl-step-text .bdl-step-text strong { font-weight: var(--bdl-font-weight-bold); }
    /* O que o editor HTML produz além do texto de vaga: o mesmo desenho do editor, para a prévia não mentir. */
    bdl-step-text .bdl-step-text a { color: var(--bdl-content-accent); }
    bdl-step-text .bdl-step-text img, bdl-step-text .bdl-step-text video { max-width: 100%; height: auto; border-radius: 8px; }
    bdl-step-text .bdl-step-text blockquote { display: flow-root; position: relative; margin: var(--bdl-sizing-scale400) 0; padding: 12px 16px 12px 56px; border-radius: 8px; background: var(--bdl-background-accent-light); font-style: italic; }
    bdl-step-text .bdl-step-text blockquote::before { content: '\\201C'; position: absolute; top: 2px; left: 16px; color: var(--bdl-content-accent); font: 700 44px/1 Georgia, 'Times New Roman', serif; font-style: normal; }
    bdl-step-text .bdl-step-text blockquote > :last-child { margin-bottom: 0; }
    bdl-step-text .bdl-step-text :is(code, kbd) { padding: 1px 6px; border-radius: 4px; background: var(--bdl-background-secondary); font-family: var(--bdl-font-family-mono); font-size: 0.9em; }
    bdl-step-text .bdl-step-text pre { padding: 12px 16px; overflow: auto; border-radius: 8px; background: var(--bdl-background-secondary); font-family: var(--bdl-font-family-mono); white-space: pre-wrap; }
    bdl-step-text .bdl-step-text hr { margin: var(--bdl-sizing-scale600) 0; border: 0; border-top: 1px solid var(--bdl-border-opaque); }
    bdl-step-text .bdl-step-text table { max-width: 100%; margin-bottom: var(--bdl-sizing-scale400); border-collapse: collapse; }
    bdl-step-text .bdl-step-text th { background: var(--bdl-background-secondary); font-weight: 600; text-align: left; }
    bdl-step-text .bdl-step-text :is(th, td) { vertical-align: top; }
    bdl-step-text .bdl-step-text caption { padding-bottom: 6px; font-weight: 600; text-align: left; }
    /* Treinamentos (D7): nível, formato e modalidade em etiquetas, no topo da apresentação. */
    bdl-step-text .bdl-step-text ul.program-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0 0 var(--bdl-sizing-scale400); padding: 0; list-style: none; }
    bdl-step-text .bdl-step-text ul.program-tags li { margin: 0; padding: 2px 12px; border: 1px solid var(--bdl-border-opaque); border-radius: 999px; font: var(--bdl-font-LabelSmall); color: var(--bdl-content-primary); }
  `,
})
export class BdlStepText {
  readonly html = input<string>('');

  /** O HTML sem `style` (marcado para reaplicar) e as declarações permitidas de cada elemento. */
  protected readonly rich = computed(() => extractInlineStyles(this.html()));
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');

  constructor() {
    afterRenderEffect(() => {
      const box = this.box().nativeElement;
      applyInlineStyles(box, this.rich().styles);
      // Cor colada que não se lê no fundo do tema (branco de site escuro na gaveta branca) volta à do tema.
      dropUnreadableColors(box);
    });
  }
}
