import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, input, output, signal } from '@angular/core';
import { BdlTooltipDirective } from '@epogram/bdl/tooltip';

export type MenuSize = 'default' | 'compact';

/** Item do Menu. `divider`/`header` p/ separador/cabeçalho; `profile` p/ item de perfil. `children` p/ submenu aninhado. */
export interface MenuItem {
  label?: string;
  disabled?: boolean;
  /**
   * Por que o item está indisponível. Exibido em tooltip ao passar o cursor.
   *
   * Desabilitar sem dizer o motivo tira a possibilidade E a explicação: o
   * usuário vê a opção apagada e não sabe o que fazer a respeito. Usar
   * sobretudo junto com `disabled`.
   */
  hint?: string;
  divider?: boolean;
  header?: string;
  profile?: { title: string; subtitle?: string; body?: string };
  children?: MenuItem[];
}

/**
 * Menu — clone fiel do `baseui/menu` (lista de opções). `<ul role="listbox">` com itens
 * `role="option"`; item destacado (hover/teclado) recebe `menuFillHover`. Base do dropdown
 * do Select. `items` (com `disabled`/`divider`/`header`), `size`.
 * `children` em cada item p/ submenu aninhado (hover p/ abrir).
 * `renderAll` renderiza filhos escondidos no DOM (SSR/a11y).
 */
@Component({
  selector: 'bdl-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  // O tooltip só abre quando o item tem `hint` — texto vazio não dispara.
  imports: [BdlTooltipDirective],
  styleUrl: './menu.component.scss',
  template: `
    <ul class="bdl-menu__list" role="listbox" [attr.aria-label]="ariaLabel()" [class.bdl-menu__list--compact]="size() === 'compact'" tabindex="0">
      @if (items().length === 0) {
        <li class="bdl-menu__empty" role="presentation">{{ emptyText() }}</li>
      }
      @for (item of items(); track $index) {
        @if (item.divider) {
          <li class="bdl-menu__divider" role="separator"></li>
        } @else if (item.header) {
          <li class="bdl-menu__header" role="presentation">{{ item.header }}</li>
        } @else if (item.profile; as p) {
          <li
            class="bdl-menu__profile"
            role="option"
            [class.bdl-menu__item--highlighted]="$index === highlighted()"
            (mouseenter)="onEnter($index, item)"
            (click)="select($index, item)"
          >
            <div class="bdl-menu__profile-img"></div>
            <div class="bdl-menu__profile-labels">
              <h6 class="bdl-menu__profile-title">{{ p.title }}</h6>
              @if (p.subtitle) { <p class="bdl-menu__profile-subtitle">{{ p.subtitle }}</p> }
              @if (p.body) { <p class="bdl-menu__profile-body">{{ p.body }}</p> }
            </div>
          </li>
        } @else {
          <li
            class="bdl-menu__item"
            [class.bdl-menu__item--has-children]="item.children?.length"
            role="option"
            [class.bdl-menu__item--highlighted]="$index === highlighted() && !item.disabled"
            [class.bdl-menu__item--disabled]="item.disabled"
            [attr.aria-disabled]="item.disabled || null"
            [attr.aria-selected]="$index === highlighted() && !item.disabled"
            [bdlTooltip]="item.hint ?? ''"
            bdlTooltipPlacement="right"
            (mouseenter)="onEnter($index, item)"
            (click)="select($index, item)"
          >
            {{ item.label }}
            @if (item.children?.length) {
              <span class="bdl-menu__chevron" aria-hidden="true">▶</span>
            }
            @if (item.children?.length) {
              @if (renderAll()) {
                <div
                  class="bdl-menu__child"
                  [hidden]="$index !== highlighted()"
                  aria-hidden="true"
                >
                  <bdl-menu
                    [items]="item.children!"
                    [size]="size()"
                    [ariaLabel]="(item.label ?? 'Submenu') + ' submenu'"
                    renderAll
                    (itemSelect)="itemSelect.emit($event)"
                  />
                </div>
              } @else {
                @if ($index === highlighted()) {
                  <div class="bdl-menu__child">
                    <bdl-menu
                      [items]="item.children!"
                      [size]="size()"
                      [ariaLabel]="(item.label ?? 'Submenu') + ' submenu'"
                      (itemSelect)="itemSelect.emit($event)"
                    />
                  </div>
                }
              }
            }
          </li>
        }
      }
    </ul>
  `,
  host: { 'data-baseweb': 'menu', class: 'bdl-menu' },
})
export class BdlMenu {
  readonly items = input<MenuItem[]>([]);
  readonly size = input<MenuSize>('default');
  readonly emptyText = input('No results');
  readonly ariaLabel = input('Menu');
  /** Índice destacado inicial (StatefulMenu initialState.highlightedIndex). */
  readonly initialHighlight = input(-1);
  /** Renderiza todos os filhos no DOM mesmo quando escondidos (SSR/renderAll). */
  readonly renderAll = input(false, { transform: booleanAttribute });
  readonly itemSelect = output<MenuItem>();

  protected readonly highlighted = signal(-1);

  constructor() {
    queueMicrotask(() => this.highlighted.set(this.initialHighlight()));
  }

  protected onEnter(i: number, item: MenuItem): void {
    if (!item.disabled) this.highlighted.set(i);
  }
  protected select(i: number, item: MenuItem): void {
    if (item.disabled) return;
    this.highlighted.set(i);
    if (!item.children?.length) this.itemSelect.emit(item);
  }
}

/** Wrapper for nested menus (z-index stacking context). */
@Component({
  selector: 'bdl-nested-menus',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<ng-content />`,
  host: { class: 'bdl-nested-menus', style: 'display:contents' },
})
export class BdlNestedMenus {}
