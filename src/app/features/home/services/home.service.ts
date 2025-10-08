import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductService } from '../../products/services/product';
import { Product } from '../../products/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private productService = inject(ProductService);

  getFeaturedProducts(limit: number = 5): Observable<Product[]> {
    return this.productService.getFeaturedProducts(limit);
  }

  getLatestProducts(limit: number = 8): Observable<Product[]> {
    return this.productService.getLimitedProducts(limit);
  }
}
