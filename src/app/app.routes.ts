import { Routes } from '@angular/router';
import { HeaderConfig } from './core/models/header-config.model';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/routes').then((m) => m.homeRoutes),
    data: {
      title: 'E-commerse Store',
      showBackButton: false,
      showHomeButton: false,
      showCartButton: true,
    } as HeaderConfig,
  },
  {
    path: 'products',
    loadChildren: () => import('./features/products/routes').then((m) => m.productRoutes),
    data: {
      headerConfig: {
        title: 'Products', // ✅ Different title
        showBackButton: false,
        showHomeButton: true,
        showCartButton: true,
      } as HeaderConfig,
    },
  },
  {
    path: 'cart',
    loadChildren: () => import('./features/cart/routes').then((m) => m.cartRoutes),
    data: {
      headerConfig: {
        title: 'Shopping Cart',
        showBackButton: true,
        showHomeButton: true,
        backRoute: '/',
      } as HeaderConfig,
    },
  },
  {
    path: '**',
    redirectTo: '',
  },
];
