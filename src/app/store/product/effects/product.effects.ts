import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductService } from '../../../features/products/services/product';
import { Product } from '../../../features/products/models/product.model';
import { catchError, exhaustMap, map, of } from 'rxjs';
import {
  loadCategories,
  loadCategoriesFailure,
  loadCategoriesSuccess,
  loadProductById,
  loadProductByIdFailure,
  loadProductByIdSuccess,
  loadProducts,
  loadProductsFailure,
  loadProductsSuccess,
} from '../actions/product.actions';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      exhaustMap(() =>
        this.productService.getAllProducts().pipe(
          map((products: Product[]) => loadProductsSuccess({ products })),
          catchError((error) => of(loadProductsFailure({ error: error.message }))),
        ),
      ),
    ),
  );
  loadProductById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProductById),
      exhaustMap(({ id }) =>
        this.productService.getProductById(+id).pipe(
          map((product: Product) => loadProductByIdSuccess({ product })),
          catchError((error) => of(loadProductByIdFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  loadCategories$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadCategories),
      exhaustMap(() =>
        this.productService.getAllCategories().pipe(
          map((categories: string[]) => loadCategoriesSuccess({ categories })),
          catchError((error) => of(loadCategoriesFailure({ error: error.message }))),
        ),
      ),
    ),
  );
}
