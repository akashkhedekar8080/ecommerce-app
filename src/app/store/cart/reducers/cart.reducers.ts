import { createReducer, on } from '@ngrx/store';
import { CartItem } from '../../../core/models/cart.model';
import {
  addToCart,
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  updateQuantity,
} from '../actions/cart.actions';

export interface CartState {
  items: CartItem[];
}

export const initialState: CartState = {
  items: [],
};

export const cartReducer = createReducer(
  initialState,

  on(addToCart, (state, { product }) => {
    const existingItem = state.items.find((i) => i.product.id === product.id);
    if (existingItem) {
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      };
    } else {
      return {
        ...state,
        items: [...state.items, { product, quantity: 1 }],
      };
    }
  }),

  on(removeFromCart, (state, { productId }) => ({
    ...state,
    items: state.items.filter((i) => i.product.id !== productId),
  })),

  on(incrementQuantity, (state, { productId }) => ({
    ...state,
    items: state.items.map((i) =>
      i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i,
    ),
  })),

  on(decrementQuantity, (state, { productId }) => ({
    ...state,
    items: state.items
      .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i))
      .filter((i) => i.quantity > 0), // Remove if quantity is 0
  })),

  on(updateQuantity, (state, { productId, quantity }) => ({
    ...state,
    items: state.items.map((i) => (i.product.id === productId ? { ...i, quantity } : i)),
  })),

  on(clearCart, (state) => ({
    ...state,
    items: [],
  })),
);
