import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { Accordion, Panel } from '@epogram/bdl/accordion';

/** Scenarios portadas de `src/accordion/__tests__/*.scenario.tsx`. */

@Component({
  selector: 'bdl-s-accordion', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Accordion, Panel],
  template: `<bdl-accordion>
    <bdl-panel title="Accordion panel 1">panel 1</bdl-panel>
    <bdl-panel title="Accordion panel 2">panel 2</bdl-panel>
    <bdl-panel title="Accordion panel 3">panel 3</bdl-panel>
  </bdl-accordion>`,
})
export class AccordionScenario {}

@Component({
  selector: 'bdl-s-accordion-expanded', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Accordion, Panel],
  template: `<bdl-accordion>
    <bdl-panel title="Default panel">stateless panel</bdl-panel>
    <bdl-panel title="Expanded provided as prop" [expanded]="true">stateless panel</bdl-panel>
    <bdl-panel title="Initial state expanded" [initialExpanded]="true">stateful panel</bdl-panel>
  </bdl-accordion>`,
})
export class ExpandedScenario {}

// Original: `<Accordion disabled>` com 2 panels colapsados. `disabled` propaga a todos;
// no clone aplicamos por panel (mesmo resultado visual).
@Component({
  selector: 'bdl-s-accordion-disabled', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Accordion, Panel],
  template: `<bdl-accordion>
    <bdl-panel title="Default panel" [disabled]="true">stateless panel</bdl-panel>
    <bdl-panel title="Expanded provided as prop" [disabled]="true">stateless panel</bdl-panel>
  </bdl-accordion>`,
})
export class DisabledScenario {}

// Original: Accordion `accordion={false}` (multi-open), expanded inicial [L1, L2],
// override Content `fontFamily: 'fantasy'`.
@Component({
  selector: 'bdl-s-accordion-controlled', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Accordion, Panel],
  styles: `.bdl-s-fantasy .bdl-panel__content { font-family: fantasy; }`,
  template: `<div class="bdl-s-fantasy"><bdl-accordion>
    <bdl-panel title="Litany I" [expanded]="open().has('L1')" (expandedChange)="toggle('L1', $event)">I must not fear.</bdl-panel>
    <bdl-panel title="Litany II" [expanded]="open().has('L2')" (expandedChange)="toggle('L2', $event)">Fear is the mind-killer.</bdl-panel>
    <bdl-panel title="Litany III" [expanded]="open().has('L3')" (expandedChange)="toggle('L3', $event)">Fear is the little-death that brings total obliteration.</bdl-panel>
  </bdl-accordion></div>`,
})
export class ControlledScenario {
  protected readonly open = signal<Set<string>>(new Set(['L1', 'L2']));
  protected toggle(key: string, isOpen: boolean): void {
    this.open.update((s) => {
      const n = new Set(s);
      isOpen ? n.add(key) : n.delete(key);
      return n;
    });
  }
}

// Original: StatelessAccordion `accordion={false}` (multi-open), expanded inicial [P1, P2].
@Component({
  selector: 'bdl-s-accordion-stateless', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Accordion, Panel],
  template: `<bdl-accordion>
    <bdl-panel title="Panel 1" [expanded]="open().has('P1')" (expandedChange)="toggle('P1', $event)">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</bdl-panel>
    <bdl-panel title="Panel 2" [expanded]="open().has('P2')" (expandedChange)="toggle('P2', $event)">Quisque luctus eu sem et pharetra.</bdl-panel>
    <bdl-panel title="Panel 3" [expanded]="open().has('P3')" (expandedChange)="toggle('P3', $event)">Proin egestas dui sed semper iaculis.</bdl-panel>
  </bdl-accordion>`,
})
export class StatelessAccordionScenario {
  protected readonly open = signal<Set<string>>(new Set(['P1', 'P2']));
  protected toggle(key: string, isOpen: boolean): void {
    this.open.update((s) => {
      const n = new Set(s);
      isOpen ? n.add(key) : n.delete(key);
      return n;
    });
  }
}

// Original: override de `ToggleIcon` — troca o chevron por texto "expand(override)" /
// "collapse(override)" conforme estado. 2 panels; "hello_world" começa expandido.
@Component({
  selector: 'bdl-s-accordion-override', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Accordion, Panel],
  template: `<bdl-accordion>
    <bdl-panel title="hello" [expanded]="a()" (expandedChange)="a.set($event)">
      <span bdlPanelToggle>{{ a() ? 'collapse(override)' : 'expand(override)' }}</span>
      hello puppeteer!
    </bdl-panel>
    <bdl-panel title="hello_world" [expanded]="b()" (expandedChange)="b.set($event)">
      <span bdlPanelToggle>{{ b() ? 'collapse(override)' : 'expand(override)' }}</span>
      hello world!
    </bdl-panel>
  </bdl-accordion>`,
})
export class PanelOverrideScenario {
  protected readonly a = signal(false);
  protected readonly b = signal(true);
}
