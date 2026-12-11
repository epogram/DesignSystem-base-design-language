import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { BdlBottomSheet } from '@epogram/bdl/bottom-sheet';
import { Button } from '@epogram/bdl/button';

/**
 * Cenário do BottomSheet — abre por botão, com título e lista de ações.
 * Demonstra backdrop, alça de arrastar (arraste para baixo p/ fechar) e Esc.
 */
@Component({
  selector: 'bdl-s-bottom-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlBottomSheet, Button],
  template: `<div style="padding:16px;display:flex;flex-direction:column;gap:12px;align-items:flex-start">
    <bdl-button kind="primary" (buttonClick)="open.set(true)">Abrir bottom sheet</bdl-button>
    <span style="font:var(--bdl-font-ParagraphSmall);color:var(--bdl-content-tertiary)">
      última ação:
      <code style="font:var(--bdl-font-MonoParagraphSmall);background:var(--bdl-background-secondary);padding:2px 6px;border-radius:4px">{{ last() }}</code>
    </span>

    <bdl-bottom-sheet [(open)]="open" title="Opções do pin">
      <ul class="bsheet-demo__list" role="list">
        <li>
          <button type="button" class="bsheet-demo__item" (click)="pick('Compartilhar')">
            <span class="material-symbols-rounded" aria-hidden="true">share</span> Compartilhar
          </button>
        </li>
        <li>
          <button type="button" class="bsheet-demo__item" (click)="pick('Salvar')">
            <span class="material-symbols-rounded" aria-hidden="true">bookmark</span> Salvar
          </button>
        </li>
        <li>
          <button type="button" class="bsheet-demo__item" (click)="pick('Editar')">
            <span class="material-symbols-rounded" aria-hidden="true">edit</span> Editar
          </button>
        </li>
        <li>
          <button type="button" class="bsheet-demo__item bsheet-demo__item--danger" (click)="pick('Excluir')">
            <span class="material-symbols-rounded" aria-hidden="true">delete</span> Excluir
          </button>
        </li>
      </ul>
    </bdl-bottom-sheet>
  </div>`,
  styles: `
    bdl-s-bottom-sheet .bsheet-demo__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
    bdl-s-bottom-sheet .bsheet-demo__item {
      display: flex;
      align-items: center;
      gap: var(--bdl-sizing-scale400);
      width: 100%;
      padding: var(--bdl-sizing-scale500) var(--bdl-sizing-scale300);
      border: none;
      background: transparent;
      cursor: pointer;
      text-align: left;
      font: var(--bdl-font-LabelMedium);
      color: var(--bdl-content-primary);
      border-radius: var(--bdl-radius-300);
      transition: background var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-s-bottom-sheet .bsheet-demo__item:hover { background: var(--bdl-background-secondary); }
    bdl-s-bottom-sheet .bsheet-demo__item .material-symbols-rounded { font-size: 1.5rem; color: var(--bdl-content-secondary); }
    bdl-s-bottom-sheet .bsheet-demo__item--danger { color: var(--bdl-content-negative); }
    bdl-s-bottom-sheet .bsheet-demo__item--danger .material-symbols-rounded { color: var(--bdl-content-negative); }
  `,
})
export class BottomSheetScenario {
  protected readonly open = signal(false);
  protected readonly last = signal('—');

  pick(action: string): void {
    this.last.set(action);
    this.open.set(false);
  }
}
