import { createAction, props } from '@ngrx/store';
import { Product } from '../../../features/products/models/product.model';

// Add product to cart
export const addToCart = createAction('[Product List] Add To Cart', props<{ product: Product }>());

// Remove product from cart
export const removeFromCart = createAction(
  '[Cart Page] Remove From Cart',
  props<{ productId: number }>(),
);

// Increment quantity
export const incrementQuantity = createAction(
  '[Cart Page] Increment Quantity',
  props<{ productId: number }>(),
);

// Decrement quantity
export const decrementQuantity = createAction(
  '[Cart Page] Decrement Quantity',
  props<{ productId: number }>(),
);

// Update quantity
export const updateQuantity = createAction(
  '[Cart Page] Update Quantity',
  props<{ productId: number; quantity: number }>(),
);

// Clear cart
export const clearCart = createAction('[Cart Page] Clear Cart');

// Load / Save cart (for persistence)
export const loadCart = createAction('[App Init] Load Cart');
export const saveCart = createAction('[Cart] Save Cart');
