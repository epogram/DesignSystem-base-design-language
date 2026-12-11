/**
 * Theme — shape espelhando o objeto `Theme` do Base Web (paridade de API pública).
 * Os VALORES vivem em `tokens/bdl-tokens.scss` (CSS custom properties); aqui
 * cada chave aponta para `var(--bdl-*)`, e a troca light/dark acontece via
 * `[data-bdl-theme]` no `.bdl-root`. (Decisão D3.)
 */
export type BdlThemeMode = 'light' | 'dark';

export interface BdlColors {
  // foundation
  primary: string; primaryA: string; primaryB: string;
  accent: string; negative: string; warning: string; positive: string;
  white: string; black: string;
  // semantic — background
  backgroundPrimary: string; backgroundSecondary: string; backgroundTertiary: string;
  backgroundInversePrimary: string; backgroundStateDisabled: string; backgroundOverlay: string;
  backgroundAccent: string; backgroundNegative: string; backgroundWarning: string; backgroundPositive: string;
  backgroundAccentLight: string; backgroundNegativeLight: string; backgroundWarningLight: string; backgroundPositiveLight: string;
  // semantic — content
  contentPrimary: string; contentSecondary: string; contentTertiary: string;
  contentInversePrimary: string; contentStateDisabled: string; contentOnColor: string;
  contentAccent: string; contentNegative: string; contentWarning: string; contentPositive: string;
  // semantic — border
  borderOpaque: string; borderTransparent: string; borderSelected: string; borderStateDisabled: string;
  borderAccent: string; borderNegative: string; borderWarning: string; borderPositive: string;
}

export interface BdlTheme {
  name: string;
  direction: 'auto' | 'ltr' | 'rtl';
  colors: BdlColors;
  typography: Record<string, string>;
  sizing: Record<string, string>;
  borders: Record<string, string>;
  lighting: Record<string, string>;
  animation: Record<string, string>;
  breakpoints: Record<'small' | 'medium' | 'large', number>;
  zIndex: { modal: number };
}
