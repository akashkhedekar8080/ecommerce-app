import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatGridListModule } from '@angular/material/grid-list';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';

import { Product } from '../models/product.model';
import { ProductService } from '../services/product';
import { addToCart } from '../../../store/cart/actions/cart.actions';
import { NotificationService } from '../../../core/services/notification.service';
import { CommonModule } from '@angular/common';
import {
  addToProductCart,
  decrementQuantityProductCart,
  incrementQuantityProductCart,
  loadProducts,
  selectAllProducts,
  selectTotalProdcutCount,
} from '../../../store';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'ecom-product-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatGridListModule,
    RouterModule,
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  isGridView = signal(true);
  currentPage = signal(0);
  pageSize = signal(5);
  private store = inject(Store);
  products = toSignal(this.store.select(selectAllProducts), { initialValue: [] });
  totalProducts = toSignal(this.store.select(selectTotalProdcutCount), { initialValue: 0 });

  private notificationService = inject(NotificationService);

  ngOnInit(): void {
    this.loadProducts();
  }
  toggleView() {
    this.isGridView.update((view) => !view);
  }

  onPageChange(event: PageEvent) {
    this.currentPage.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadProducts();
  }

  private loadProducts() {
    this.store.dispatch(loadProducts());
  }

  addToCart(product: Product) {
    this.store.dispatch(addToProductCart({ productId: product.id }));
    this.notificationService.showSuccess(`${product.title} added to cart!`);
  }
  incrementQuantity(product: Product) {
    this.store.dispatch(incrementQuantityProductCart({ productId: product.id }));
    this.notificationService.showSuccess(`${product.title} increment  quantity to cart!`);
  }
  decrementQuantity(product: Product) {
    this.store.dispatch(decrementQuantityProductCart({ productId: product.id }));
    this.notificationService.showSuccess(`${product.title} decrement quantity  to cart!`);
  }
}
