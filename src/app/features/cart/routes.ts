import { Routes } from '@angular/router';

export const cartRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/cart.page').then((m) => m.CartPageComponent),
  },
];
