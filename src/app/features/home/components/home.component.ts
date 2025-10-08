import { Component, computed, signal, inject, OnInit, WritableSignal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Store } from '@ngrx/store';
import { addToCart, saveCart } from '../../../store/cart/actions/cart.actions';
import { NotificationService } from '../../../core/services/notification.service';
import { Product } from '../../products/models/product.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { loadProducts, selectAllProducts, selectProductsLoading } from '../../../store';

@Component({
  selector: 'ecom-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatToolbarModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly notificationService = inject(NotificationService);
  readonly allProducts = toSignal(this.store.select(selectAllProducts), { initialValue: [] });
  readonly loading = toSignal(this.store.select(selectProductsLoading), { initialValue: false });
  readonly featuredProducts = computed(() => this.allProducts().slice(0, 6));

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }
  addToCart(product: Product): void {
    this.store.dispatch(addToCart({ product }));
    this.store.dispatch(saveCart());
    this.notificationService.showSuccess(`${product.title} added to cart!`);
  }
  viewAllProducts(): void {
    this.router.navigate(['/products']);
  }
}
