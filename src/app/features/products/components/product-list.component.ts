import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';

import { Product } from '../models/product.model';
import { ProductService } from '../services/product';
import { addToCart, saveCart } from '../../../store/cart/actions/cart.actions';
import { NotificationService } from '../../../core/services/notification.service';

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
    MatSnackBarModule,
    RouterModule,
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent {
  private isGridViewSignal = signal(true);
  private currentPageSignal = signal(0);
  private pageSizeSignal = signal(5);
  private productsSignal = signal<Product[]>([]);
  private totalProductsSignal = signal(0);

  private productService = inject(ProductService);
  private store = inject(Store);
  private notificationService = inject(NotificationService);

  constructor() {
    this.loadProducts();
  }

  // Computed signals
  isGridView = computed(() => this.isGridViewSignal());
  currentPage = computed(() => this.currentPageSignal());
  pageSize = computed(() => this.pageSizeSignal());
  products = computed(() => this.productsSignal());
  totalProducts = computed(() => this.totalProductsSignal());

  toggleView() {
    this.isGridViewSignal.set(!this.isGridViewSignal());
  }

  onPageChange(event: PageEvent) {
    this.currentPageSignal.set(event.pageIndex);
    this.pageSizeSignal.set(event.pageSize);
    this.loadProducts();
  }

  private loadProducts() {
    this.productService
      .getProducts({
        page: this.currentPage() + 1,
        limit: this.pageSize(),
      })
      .subscribe((response: { products: Product[]; total: number }) => {
        this.productsSignal.set(response.products);
        this.totalProductsSignal.set(response.total);
      });
  }

  addToCart(product: Product) {
    this.store.dispatch(addToCart({ product }));
    this.store.dispatch(saveCart());
    this.notificationService.showSuccess(`${product.title} added to cart!`);
  }
}
