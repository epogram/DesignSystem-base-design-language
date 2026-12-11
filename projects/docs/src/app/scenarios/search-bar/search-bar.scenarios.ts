import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { SearchBar } from '@epogram/bdl/search-bar';

/** Cenários do SearchBar — campo de busca. */
@Component({
  selector: 'bdl-s-search-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SearchBar],
  template: `<div style="padding:16px;max-width:420px">
    <bdl-search-bar />
  </div>`,
})
export class SearchBarScenario {}
