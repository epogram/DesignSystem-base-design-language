import { Type } from '@angular/core';

export interface MenuRouterLink {
  label: string;
  link: string;
  target: string | null;
  closeMenu: boolean;
}

/**
 * Descritor de componente embutido: o item, ao abrir (drill-down), renderiza
 * o componente cujo nome (`element`) está registrado no `MenuComponentRegistry`.
 * `input` alimenta os @Input via NgComponentOutlet. `output` fica reservado
 * (paridade com o modelo do servidor; NgComponentOutlet não liga @Output).
 */
export interface MenuComponent {
  element: string;
  input: Record<string, unknown> | null;
  output: Record<string, string> | null;
}

/**
 * Allow-list nome → classe. O flyout é desacoplado (não conhece componentes de
 * app), então o host (shell) fornece o mapeamento via input `componentRegistry`.
 */
export type MenuComponentRegistry = Record<string, Type<unknown>>;

export interface MenuItem {
  /** Nome de um Material Symbol, renderizado como ligatura. Fallback de `iconUrl`. */
  icon: string;
  /**
   * Marca no lugar do glifo — o caminho vem do DADO, não daqui: o flyout é desacoplado e não
   * mantém catálogo de imagens de app, do mesmo jeito que não conhece os componentes embutidos.
   *
   * **A imagem tem de ser preta sobre transparente.** A coluna de ícones é monocromática por
   * definição — é o que faz oito itens seguidos lerem como uma lista e não como oito adesivos —,
   * então o componente a inverte no tema escuro, como o glifo troca de cor. Uma marca colorida
   * aqui seria o único elemento da gaveta que ignora o tema.
   *
   * Vazio (ou ausente) = o item usa `icon`.
   */
  iconUrl?: string;
  name: string;
  description: string;
  routerLink: MenuRouterLink | null;
  component: MenuComponent | null;
  text: string | null;
}

export interface MenuSection {
  id: string;
  name: string;
  description: string;
}

export interface MenuSectionDetail extends MenuSection {
  items: MenuItem[];
}
