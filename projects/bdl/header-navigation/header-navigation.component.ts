import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, computed, input } from '@angular/core';

export type NavAlign = 'left' | 'center' | 'right';

/**
 * HeaderNavigation — clone de `baseui/header-navigation`. `<nav>` flex com `ul[bdlNavList]`
 * (alinhadas left/center/right) e `li[bdlNavItem]`. Nenhum token novo.
 */
@Component({
  selector: 'bdl-header-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './header-navigation.component.scss',
  template: `<ng-content />`,
  host: { 'data-baseweb': 'header-navigation', role: 'navigation', class: 'bdl-header-nav' },
})
export class BdlHeaderNavigation {}

/** Lista de navegação alinhada (left/center/right). Host = `<ul>`. */
@Directive({
  selector: 'ul[bdlNavList]',
  host: { '[class]': 'cls()' },
})
export class BdlNavList {
  readonly align = input<NavAlign>('left');
  protected readonly cls = computed(() => `bdl-header-nav__list bdl-header-nav__list--${this.align()}`);
}

/** Item de navegação. Host = `<li>`. */
@Directive({
  selector: 'li[bdlNavItem]',
  host: { class: 'bdl-header-nav__item' },
})
export class BdlNavItem {}
