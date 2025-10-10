import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../reducers/product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(
  selectProductState,
  (state: ProductState) => state.products,
);

export const selectCartProducts = createSelector(selectProductState, (state: ProductState) =>
  state.products.filter((product) => (product.quantity || 0) > 0),
);
export const selectCartProductsTotal = createSelector(selectCartProducts, (product) =>
  product.reduce((total, i) => (total += (i.quantity || 0) * i.price), 0),
);
export const selectCartProductsTotalCount = createSelector(
  selectCartProducts,
  (product) => product.length,
);

export const selectSelectedProduct = createSelector(
  selectProductState,
  (state) => state.selectedProduct,
);

export const selectTotalProdcutCount = createSelector(
  selectProductState,
  (state: ProductState) => state.products.length,
);

export const selectCategories = createSelector(selectProductState, (state) => state.categories);

export const selectSelectedCategory = createSelector(
  selectProductState,
  (state) => state.selectedCategory,
);

export const selectProductsLoading = createSelector(selectProductState, (state) => state.loading);

export const selectProductsError = createSelector(selectProductState, (state) => state.error);

export const selectProductCount = createSelector(selectAllProducts, (products) => products.length);
