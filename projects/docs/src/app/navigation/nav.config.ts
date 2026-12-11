/** Caminho-base onde o site está montado. */
export const BDL_BASE = '/bdl';

/** routerLink absoluto a partir de um path relativo do nav. */
export function bdlLink(path: string): string[] {
  return [BDL_BASE, ...path.split('/').filter(Boolean)];
}
