import { Routes } from '@angular/router';
import { AUTH_ROUTES } from './auth/auth.routes';
import { PAGE_ROUTES } from './pages/page.routes';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products/all',
  },
  ...AUTH_ROUTES,
  ...PAGE_ROUTES,
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found'),
  },
];
