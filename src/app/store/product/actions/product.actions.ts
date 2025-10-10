import { createAction, props } from '@ngrx/store';
import { Product } from '../../../features/products/models/product.model';

export const loadProducts = createAction('[Product list] load products');

export const loadProductsSuccess = createAction(
  '[Product Api] Load Product success',
  props<{ products: Product[] }>(),
);

export const loadProductsFailure = createAction(
  '[Product API] Load Products Failure',
  props<{ error: string | null }>(),
);

export const loadProductById = createAction(
  '[Product Detail] Load Product By Id',
  props<{ id: number }>(),
);

export const loadProductByIdSuccess = createAction(
  '[Product API] Load Product By Id Success',
  props<{ product: Product }>(),
);

export const loadProductByIdFailure = createAction(
  '[Product API] Load Product By Id Failure',
  props<{ error: string | null }>(),
);

export const loadCategories = createAction('[Product List] Load Categories');

export const loadCategoriesSuccess = createAction(
  '[Product API] Load Categories Success',
  props<{ categories: string[] }>(),
);

export const loadCategoriesFailure = createAction(
  '[Product API] Load Categories Failure',
  props<{ error: string | null }>(),
);

export const setSelectedCategory = createAction(
  '[Product List] Set Selected Category',
  props<{ category: string }>(),
);

export const addToProductCart = createAction(
  '[Product list] add product to cart',
  props<{ productId: number }>(),
);
export const incrementQuantityProductCart = createAction(
  '[Product list] increment quantity product to cart',
  props<{ productId: number }>(),
);
export const decrementQuantityProductCart = createAction(
  '[Product list] decrement quantity product to cart',
  props<{ productId: number }>(),
);
export const removeCartProductCart = createAction(
  '[Product list] remove from product  cart',
  props<{ productId: number }>(),
);
