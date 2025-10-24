import { Routes } from '@angular/router';
import { PAGE_ROUTES } from './pages/page.routes';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products/all',
  },
  ...PAGE_ROUTES,
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found'),
  },
];
