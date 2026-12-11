import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { BdlTab, BdlTabs } from '@epogram/bdl/tabs';

/** Scenarios portadas de `src/tabs/__tests__/*.scenario.tsx`. */

// tabs.scenario.tsx — StatefulTabs com 3 abas.
@Component({
  selector: 'bdl-s-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTabs, BdlTab],
  template: `
    <bdl-tabs>
      <bdl-tab title="Tab Link 1">Tab 1 content</bdl-tab>
      <bdl-tab title="Tab Link 2">Tab 2 content</bdl-tab>
      <bdl-tab title="Tab Link 3">Tab 3 content</bdl-tab>
    </bdl-tabs>
  `,
})
export class TabsScenario {}

// tabs-one-child.scenario.tsx — StatefulTabs com 1 aba.
@Component({
  selector: 'bdl-s-tabs-one-child',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTabs, BdlTab],
  template: `
    <bdl-tabs>
      <bdl-tab title="Tab Link 1">Tab 1 content</bdl-tab>
    </bdl-tabs>
  `,
})
export class TabsOneChildScenario {}

// tabs-controlled.scenario.tsx — Tabs controlado; o painel mostra content[activeKey].
@Component({
  selector: 'bdl-s-tabs-controlled',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTabs, BdlTab],
  template: `
    <bdl-tabs [activeKey]="activeKey()" (activeKeyChange)="activeKey.set($event)">
      <bdl-tab title="Tab Link 1"><div>{{ content[+activeKey()] }}</div></bdl-tab>
      <bdl-tab title="Tab Link 2"><div>{{ content[+activeKey()] }}</div></bdl-tab>
      <bdl-tab title="Tab Link 3"><div>{{ content[+activeKey()] }}</div></bdl-tab>
    </bdl-tabs>
  `,
})
export class TabsControlledScenario {
  protected readonly activeKey = signal('0');
  protected readonly content = ['Tab Content 1', 'Tab Content 2', 'Tab Content 3'];
}
