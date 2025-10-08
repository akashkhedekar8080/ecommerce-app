import { Routes } from '@angular/router';

export const productRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/products.page').then((m) => m.ProductsPageComponent),
  },
];
