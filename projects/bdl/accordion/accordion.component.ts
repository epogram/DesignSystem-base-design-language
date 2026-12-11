import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/**
 * Accordion — fiel a `baseui/accordion` (Root `ul`). Container que empilha `<bdl-panel>`.
 * Cada Panel gerencia sua expansão (independente), como o Accordion stateless do Base Web.
 */
@Component({
  selector: 'bdl-accordion',
  exportAs: 'bdlAccordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<ng-content select="bdl-panel" />`,
  styles: `
    .bdl-accordion, bdl-accordion { display: block; width: 100%; list-style: none; }
  `,
  host: { class: 'bdl-accordion', role: 'presentation' },
})
export class Accordion {}
