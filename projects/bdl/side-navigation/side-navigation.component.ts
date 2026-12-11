import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  input,
  output,
} from '@angular/core';

export interface NavItem {
  title: string;
  itemId?: string;
  disabled?: boolean;
  subNav?: NavItem[];
}

export interface NavChangeEvent {
  item: NavItem;
  event: MouseEvent;
}

/**
 * Recursive nav item — renders a link (leaf) or a group label + optional subNav list.
 * Group labels (no itemId) are always bold + uppercase; leaf links are normal weight.
 */
@Component({
  selector: 'bdl-side-nav-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    @if (item().itemId) {
      <a
        class="bdl-sn__link"
        [attr.href]="item().itemId"
        (click)="onLinkClick($event)"
      >
        <div
          class="bdl-sn__item bdl-sn__item--selectable"
          [class.bdl-sn__item--active]="isActive()"
          [class.bdl-sn__item--disabled]="item().disabled"
          [style.padding-left]="paddingLeft()"
        >{{ item().title }}</div>
      </a>
    } @else {
      <div
        class="bdl-sn__item bdl-sn__item--group"
        [style.padding-left]="paddingLeft()"
      >{{ item().title }}</div>
    }

    @if (item().subNav?.length) {
      <ul class="bdl-sn__sub" role="list">
        @for (sub of item().subNav!; track sub.itemId ?? sub.title) {
          <li class="bdl-sn__li">
            <bdl-side-nav-item
              [item]="sub"
              [level]="level() + 1"
              [activeItemId]="activeItemId()"
              (navChange)="navChange.emit($event)"
            />
          </li>
        }
      </ul>
    }
  `,
})
export class BdlSideNavItem {
  readonly item = input.required<NavItem>();
  readonly level = input(1);
  readonly activeItemId = input('/');

  readonly navChange = output<NavChangeEvent>();

  readonly isActive = computed(() => this.item().itemId === this.activeItemId());
  readonly paddingLeft = computed(() => `calc(var(--bdl-sizing-scale800, 32px) * ${this.level()})`);

  onLinkClick(event: MouseEvent): void {
    event.preventDefault();
    if (!this.item().disabled) {
      this.navChange.emit({ item: this.item(), event });
    }
  }
}

/**
 * BdlSideNav — clone de baseui/side-navigation.
 * Navegação lateral com suporte a itens aninhados arbitrários, seleção e disabled.
 */
@Component({
  selector: 'bdl-side-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlSideNavItem],
  styleUrl: './side-navigation.component.scss',
  template: `
    <nav
      class="bdl-sn"
      data-baseweb="side-navigation"
      role="navigation"
    >
      <ul class="bdl-sn__sub" role="list">
        @for (item of items(); track item.itemId ?? item.title) {
          <li class="bdl-sn__li">
            <bdl-side-nav-item
              [item]="item"
              [level]="1"
              [activeItemId]="activeItemId()"
              (navChange)="onChange.emit($event)"
            />
          </li>
        }
      </ul>
    </nav>
  `,
})
export class BdlSideNav {
  readonly items = input<NavItem[]>([]);
  readonly activeItemId = input('/');

  readonly onChange = output<NavChangeEvent>();
}
