import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../reducers/product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(
  selectProductState,
  (state: ProductState) => state.products,
);

export const selectSelectedProduct = createSelector(
  selectProductState,
  (state) => state.selectedProduct,
);

export const selectCategories = createSelector(selectProductState, (state) => state.categories);

export const selectSelectedCategory = createSelector(
  selectProductState,
  (state) => state.selectedCategory,
);

export const selectProductsLoading = createSelector(selectProductState, (state) => state.loading);

export const selectProductsError = createSelector(selectProductState, (state) => state.error);

export const selectProductCount = createSelector(selectAllProducts, (products) => products.length);

export const selectFilteredProducts = createSelector(
  selectAllProducts,
  selectSelectedCategory,
  (products, category) => {
    if (!category) return products;
    return products.filter((p) => p.category === category);
  },
);
