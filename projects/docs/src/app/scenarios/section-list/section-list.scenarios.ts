import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { SectionItem, SectionList } from '@epogram/bdl/section-list';

/** Cenários do SectionList — lista com itens clicáveis e estáticos. */
@Component({
  selector: 'bdl-s-section-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SectionList, SectionItem],
  template: `<div style="padding:16px;max-width:480px">
    <bdl-section-list>
      <bdl-section-item [clickable]="true">
        <span item-start class="material-symbols-rounded">laptop</span>
        <div><strong>Device Name</strong><br /><span>macOS · Safari 17</span></div>
      </bdl-section-item>
      <bdl-section-item>
        <span item-start class="material-symbols-rounded">phone_iphone</span>
        <div><strong>iPhone 15</strong><br /><span>iOS 18 · Safari</span></div>
      </bdl-section-item>
    </bdl-section-list>
  </div>`,
})
export class SectionListScenario {}
