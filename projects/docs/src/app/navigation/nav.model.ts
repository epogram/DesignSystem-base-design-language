/**
 * Modelo de navegação do site de docs. Espelha `documentation-site/routes.jsx`
 * do Base Web (hierarquia/categorias/ids idênticos). Fonte única p/ rotas, sidebar e busca.
 */
export type BdlNavStatus = 'ready' | 'soon' | 'na';

export interface BdlNavItem {
  label: string;
  /** Caminho relativo à raiz do DS (`/bdl`). '' = home. Ex.: 'components/button'. */
  path: string;
  status: BdlNavStatus;
  keywords?: string[];
}

export interface BdlNavGroup {
  label: string;
  items: BdlNavItem[];
}

export interface BdlNavCategory {
  label: string;
  icon?: string;
  groups: BdlNavGroup[];
}
