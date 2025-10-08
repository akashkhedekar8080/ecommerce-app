import { createReducer, on } from '@ngrx/store';
import { Product } from '../../../features/products/models/product.model';
import { loadCategories, loadCategoriesFailure, loadCategoriesSuccess, loadProductById, loadProductByIdFailure, loadProductByIdSuccess, loadProducts, loadProductsFailure, loadProductsSuccess, setSelectedCategory } from '../actions/product.actions';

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
  on(loadProductsFailure, (state:ProductState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(loadProductById, (state:ProductState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(loadProductByIdSuccess, (state:ProductState, { product }) => ({
    ...state,
    selectedProduct: product,
    loading: false,
    error: null,
  })),

  on(loadProductByIdFailure, (state:ProductState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(loadCategories, (state:ProductState) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(loadCategoriesSuccess, (state:ProductState, { categories }) => ({
    ...state,
    categories,
    loading: false,
    error: null,
  })),

  on(loadCategoriesFailure, (state:ProductState, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(setSelectedCategory, (state:ProductState, { category }) => ({
    ...state,
    selectedCategory: category,
  })),
);
