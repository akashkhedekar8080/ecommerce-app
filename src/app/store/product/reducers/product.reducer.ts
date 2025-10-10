import { createReducer, on } from '@ngrx/store';
import { Product } from '../../../features/products/models/product.model';
import {
  addToProductCart,
  decrementQuantityProductCart,
  incrementQuantityProductCart,
  loadCategories,
  loadCategoriesFailure,
  loadCategoriesSuccess,
  loadProductById,
  loadProductByIdFailure,
  loadProductByIdSuccess,
  loadProducts,
  loadProductsFailure,
  loadProductsSuccess,
  removeCartProductCart,
  setSelectedCategory,
} from '../actions/product.actions';

export interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  categories: string[];
  selectedCategory: string | null;
  loading: boolean;
  error: string | null;
}

export const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  categories: [],
  selectedCategory: null,
  loading: false,
  error: null,
};

export const ProductReducer = createReducer(
  initialState,
  on(loadProducts, (state: ProductState) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(loadProductsSuccess, (state: ProductState, { products }) => ({
    ...state,
    products,
    loading: false,
    error: null,
  })),
  on(loadProductsFailure, (state: ProductState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(addToProductCart, (state: ProductState, { productId }) => ({
    ...state,
    products: state.products.map((i) =>
      i.id === productId ? { ...i, quantity: (i.quantity || 0) + 1 } : i,
    ),
  })),
  on(removeCartProductCart, (state: ProductState, { productId }) => ({
    ...state,
    products: state.products.map((i) => (i.id === productId ? { ...i, quantity: 0 } : i)),
  })),
  on(incrementQuantityProductCart, (state: ProductState, { productId }) => ({
    ...state,
    products: state.products.map((product) =>
      product.id === productId ? { ...product, quantity: (product.quantity || 0) + 1 } : product,
    ),
  })),
  on(decrementQuantityProductCart, (state: ProductState, { productId }) => ({
    ...state,
    products: state.products.map((product) =>
      product.id === productId ? { ...product, quantity: (product.quantity || 0) - 1 } : product,
    ),
  })),
  on(loadProductById, (state: ProductState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(loadProductByIdSuccess, (state: ProductState, { product }) => ({
    ...state,
    selectedProduct: product,
    loading: false,
    error: null,
  })),

  on(loadProductByIdFailure, (state: ProductState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(loadCategories, (state: ProductState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(loadCategoriesSuccess, (state: ProductState, { categories }) => ({
    ...state,
    categories,
    loading: false,
    error: null,
  })),

  on(loadCategoriesFailure, (state: ProductState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(setSelectedCategory, (state: ProductState, { category }) => ({
    ...state,
    selectedCategory: category,
  })),
);
