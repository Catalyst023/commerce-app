import type { Routes } from '@angular/router';

export const PAGE_ROUTES: Routes = [
  {
    path: 'products/:category',
    loadComponent: () => import('./products-grid/products-grid'),
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./my-wishlist/my-wishlist'),
  },
  {
    path: 'cart',
    loadComponent: () => import('./my-cart/my-cart'),
  },
];
