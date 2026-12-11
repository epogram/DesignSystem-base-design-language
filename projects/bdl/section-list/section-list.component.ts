import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
  booleanAttribute,
} from '@angular/core';

/**
 * SectionList / SectionItem — lista de seções com itens (projeção item-start /
 * conteúdo / item-end). Migração do @shared/components/section-list para o BDL:
 * estilos via --bdl-* (bordas/interação). API preservada.
 * Seletores bdl-section-list / bdl-section-item; classes SectionList / SectionItem.
 */
@Component({
  selector: 'bdl-section-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'section-item',
    role: 'listitem',
    '[class.section-item--clickable]': 'clickable()',
  },
  template: `
    <ng-content select="[item-start]" />
    <div class="section-item__content">
      <ng-content />
    </div>
    <ng-content select="[item-end]" />
  `,
  styles: `
    bdl-section-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.25rem;
      border-bottom: 1px solid var(--bdl-border-transparent);
      background: transparent;
      transition: background-color var(--bdl-timing-200) var(--bdl-ease-out);

      &:last-child {
        border-bottom: none;
      }
    }

    bdl-section-item.section-item--clickable {
      cursor: pointer;

      @media (hover: hover) {
        &:hover {
          background-color: var(--bdl-overlay-hover);
        }
      }
    }

    bdl-section-item .section-item__content {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }
  `,
})
export class SectionItem {
  clickable = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'bdl-section-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'section-list',
    role: 'list',
  },
  template: `<ng-content />`,
  styles: `
    bdl-section-list {
      display: block;
      list-style: none;
      margin: 0;
      padding: 0;
      border: 1px solid var(--bdl-border-transparent);
      border-radius: 0.75rem;
      overflow: hidden;
    }
  `,
})
export class SectionList {}
