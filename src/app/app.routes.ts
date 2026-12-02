import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'ui-kit',
    title: 'Sistema visual | Esencia sin Ciencia',
    loadComponent: () =>
      import('./shared/pages/foundation-preview/foundation-preview.page').then(
        (module) => module.FoundationPreviewPage
      )
  },
  { path: '', pathMatch: 'full', redirectTo: 'ui-kit' },
  { path: '**', redirectTo: 'ui-kit' }
];
