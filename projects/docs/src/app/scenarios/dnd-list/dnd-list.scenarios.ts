import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlDndList } from '@epogram/bdl/dnd-list';

/** Scenario portada de `src/dnd-list/__tests__/dnd-list.scenario.tsx`. */

// dnd-list.scenario.tsx — StatefulList 6 itens, Root width 344px.
@Component({
  selector: 'bdl-s-dnd-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlDndList],
  template: `<bdl-dnd-list style="width:344px" [items]="items" />`,
})
export class DndListScenario {
  protected readonly items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6'];
}
