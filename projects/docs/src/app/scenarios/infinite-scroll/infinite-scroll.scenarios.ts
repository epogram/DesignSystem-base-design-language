import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { InfiniteScroll } from '@epogram/bdl/infinite-scroll';

/** Cenários do InfiniteScroll — sentinela com spinner de carregamento. */
@Component({
  selector: 'bdl-s-infinite-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [InfiniteScroll],
  template: `<div style="padding:16px">
    <bdl-infinite-scroll [loading]="true" />
  </div>`,
})
export class InfiniteScrollScenario {}
