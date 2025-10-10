import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';

import { CartItem } from '../../../core/models/cart.model';
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from '../../../store/cart/actions/cart.actions';
import {
  selectCartItemCount,
  selectCartItems,
  selectCartTotalValue,
} from '../../../store/cart/selectors/cart.selectors';
import { NotificationService } from '../../../core/services/notification.service';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  removeCartProductCart,
  selectCartProducts,
  selectCartProductsTotal,
  selectCartProductsTotalCount,
} from '../../../store';

@Component({
  selector: 'ecom-cart',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatDividerModule,
    MatSnackBarModule,
    RouterModule,
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent {
  private store = inject(Store);
  private notificationService = inject(NotificationService);
  readonly cartItems = toSignal(this.store.select(selectCartProducts), { initialValue: [] });
  readonly cartTotal = toSignal(this.store.select(selectCartProductsTotal), { initialValue: 0 });
  readonly totalItems = toSignal(this.store.select(selectCartProductsTotalCount), {
    initialValue: 0,
  });

  incrementQuantity(item: CartItem) {
    this.store.dispatch(
      incrementQuantity({
        productId: item.product.id,
      }),
    );
  }

  decrementQuantity(item: CartItem) {
    if (item.quantity > 1) {
      this.store.dispatch(
        decrementQuantity({
          productId: item.product.id,
        }),
      );
    }
  }

  removeFromCart(productId: number) {
    const item = this.cartItems().find((item) => item.id === productId);
    this.store.dispatch(removeCartProductCart({ productId }));
    if (item) {
      this.notificationService.showInfo(`${item.title} removed from cart`);
    }
  }
}
