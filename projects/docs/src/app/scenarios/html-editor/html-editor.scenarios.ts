import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BdlStepText } from '@epogram/bdl/step-text';
import { BdlHtmlEditorField, BdlHtmlEditor } from '@epogram/bdl/html-editor';

const SAMPLE = `<h1>Bem-vindo ao Editor HTML!</h1>
<p>Este é um editor de texto moderno, que oferece uma experiência rica e intuitiva para criar e editar seus conteúdos com facilidade.</p>
<p><img src="/assets/bdl/venice.jpg" alt="Canal de Veneza com gôndolas" width="420" style="max-width: 100%; float: right; margin: 0 0 8px 16px;"></p>
<h2 style="border-left: 4px solid #276ef1; padding-left: 12px;">Principais recursos</h2>
<ul>
  <li><strong>Formatação</strong> completa de texto e parágrafos</li>
  <li>Inserção de imagens, vídeos e tabelas</li>
  <li>Suporte a <code>HTML</code> e código-fonte</li>
  <li>Verificação ortográfica e muito mais!</li>
</ul>
<blockquote>Grandes ideias começam com um bom editor.</blockquote>
<table style="border-collapse: collapse; width: 100%;">
  <thead><tr><th style="border: 1px solid #c4c4c4; padding: 8px;">Recurso</th><th style="border: 1px solid #c4c4c4; padding: 8px;">Descrição</th></tr></thead>
  <tbody>
    <tr><td style="border: 1px solid #c4c4c4; padding: 8px;"><strong>Edição de código</strong></td><td style="border: 1px solid #c4c4c4; padding: 8px;">Acesse e edite diretamente o HTML.</td></tr>
    <tr><td style="border: 1px solid #c4c4c4; padding: 8px;"><strong>Personalização</strong></td><td style="border: 1px solid #c4c4c4; padding: 8px;">Ajuste fontes, cores e estilos.</td></tr>
    <tr><td style="border: 1px solid #c4c4c4; padding: 8px;"><strong>Produtividade</strong></td><td style="border: 1px solid #c4c4c4; padding: 8px;">Crie conteúdos com agilidade.</td></tr>
  </tbody>
</table>`;

/** O editor sozinho, com o conteúdo de exemplo: menus, barras, tabela, imagem, citação e código. */
@Component({
  selector: 'bdl-s-html-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlHtmlEditor],
  template: `
    <div style="padding: 16px">
      <bdl-html-editor height="680px" ariaLabel="Editor de exemplo" showSave [value]="sample" (valueChange)="html.set($event)" />
      <p style="margin: 12px 0 0; color: var(--bdl-content-secondary); font: var(--bdl-font-ParagraphXSmall)">
        {{ html().length ? html().length + ' caracteres de HTML emitidos' : 'Edite o texto para ver o valor emitido.' }}
      </p>
    </div>
  `,
})
export class HtmlEditorScenario {
  protected readonly sample = SAMPLE;
  protected readonly html = signal('');
}

/**
 * O campo de formulário: o textarea mostra o HTML; clicar nele abre o editor num modal grande, e fechar o modal
 * traz o HTML de volta. Abaixo, o mesmo HTML desenhado como na página pública (`bdl-step-text`).
 */
@Component({
  selector: 'bdl-s-html-editor-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ReactiveFormsModule, BdlHtmlEditorField, BdlStepText],
  template: `
    <div style="display: grid; gap: 16px; max-width: 760px; padding: 16px">
      <div style="display: grid; gap: 6px">
        <label for="s-hef-desc" style="font: var(--bdl-font-LabelMedium); color: var(--bdl-content-primary)">Descrição</label>
        <bdl-html-editor-field inputId="s-hef-desc" modalTitle="Descrição do programa" [formControl]="control" />
      </div>
      <section aria-labelledby="s-hef-preview" style="padding: 16px; border-radius: 12px; background: var(--bdl-background-secondary)">
        <h2 id="s-hef-preview" style="margin: 0 0 8px; font: var(--bdl-font-LabelMedium); color: var(--bdl-content-primary)">Como aparece na página</h2>
        <bdl-step-text [html]="control.value" />
      </section>
    </div>
  `,
})
export class HtmlEditorFieldScenario {
  protected readonly control = new FormControl(SAMPLE, { nonNullable: true });
}
