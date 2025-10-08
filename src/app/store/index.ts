import { ProductState } from './product/reducers/product.reducer';
import { CartState } from './cart/reducers/cart.reducers';

export interface AppState {
  products: ProductState;
  cart: CartState;
}

// Product exports
export * from './product/actions/product.actions';
export * from './product/reducers/product.reducer';
export * from './product/effects/product.effects';
export * from './product/selectors/product.selectors';

// Cart exports
export * from './cart/actions/cart.actions';
export * from './cart/selectors/cart.selectors';
export { cartReducer } from './cart/reducers/cart.reducers';
