import { Routes } from '@angular/router';

// O site mora em /bdl (os links da navegação e das páginas usam esse prefixo — BDL_BASE).
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'bdl' },
  {
    path: 'bdl',
    loadChildren: () => import('./index.routes').then((m) => m.BASE_DESIGN_LANGUAGE_ROUTES),
  },
  { path: '**', redirectTo: 'bdl' },
];
