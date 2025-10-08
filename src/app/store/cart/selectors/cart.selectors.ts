import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from '../reducers/cart.reducers';

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCartItems = createSelector(selectCartState, (state) => state.items);

export const selectCartItemCount = createSelector(selectCartItems, (items) =>
  items.reduce((count, item) => count + item.quantity, 0),
);

export const selectCartTotalValue = createSelector(selectCartItems, (items) =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0),
);

export const selectIsCartEmpty = createSelector(selectCartItems, (items) => items.length === 0);

export const selectProductQuantityInCart = (productId: number) =>
  createSelector(selectCartItems, (items) => {
    const item = items.find((i) => i.product.id === productId);
    return item ? item.quantity : 0;
  });

export const selectIsProductInCart = (productId: number) =>
  createSelector(selectCartItems, (items) => items.some((i) => i.product.id === productId));
