import type { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login'),
  },
  {
    path: 'sign-up',
    loadComponent: () => import('./sign-up/sign-up'),
  },
];
