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
  products = signal<Product[]>([]);
  totalProducts = signal(0);

  private productService = inject(ProductService);
  private store = inject(Store);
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
    this.productService
      .getProducts({
        page: this.currentPage() + 1,
        limit: this.pageSize(),
      })
      .subscribe((response) => {
        this.products.set(response.products);
        this.totalProducts.set(response.total);
      });
  }

  addToCart(product: Product) {
    this.store.dispatch(addToCart({ product }));
    this.notificationService.showSuccess(`${product.title} added to cart!`);
  }
}
