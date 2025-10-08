import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import {
  Product as ProductType,
  ProductListParams,
  ProductListResponse,
} from '../models/product.model';
import { Api } from '../../../core/services/api';
import { ApiEndPoints } from '../../../core/constants/api-endpoints.constants';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiService = inject(Api);

  getAllProducts(params?: ProductListParams): Observable<ProductType[]> {
    const queryParams = params
      ? this.apiService.buildParams({
          limit: params.limit ?? 10,
          sort: params.sortOrder ?? 'asc',
        })
      : undefined;

    return this.apiService.get<ProductType[]>(ApiEndPoints.products.all, { params: queryParams });
  }

  getProducts(params?: ProductListParams): Observable<ProductListResponse> {
    return this.getAllProducts().pipe(
      map((products) => {
        const page = params?.page || 1;
        const limit = params?.limit || 5;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedProducts = products.slice(startIndex, endIndex);

        return {
          products: paginatedProducts,
          total: products.length,
          page: page,
          totalPages: Math.ceil(products.length / limit),
        };
      }),
    );
  }

  getProductById(id: number): Observable<ProductType> {
    return this.apiService.get<ProductType>(ApiEndPoints.products.byId(id));
  }

  getProductsByCategory(category: string): Observable<ProductType[]> {
    return this.apiService.get<ProductType[]>(ApiEndPoints.products.byCategory(category));
  }

  getAllCategories(): Observable<string[]> {
    return this.apiService.get<string[]>(ApiEndPoints.products.categories);
  }

  getLimitedProducts(limit: number): Observable<ProductType[]> {
    const params = this.apiService.buildParams({ limit });
    return this.apiService.get<ProductType[]>(ApiEndPoints.products.all, { params });
  }

  searchProducts(searchTerm: string): Observable<ProductType[]> {
    return this.getAllProducts().pipe(
      map((products) =>
        products.filter((product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
      ),
    );
  }

  filterByPriceRange(minPrice: number, maxPrice: number): Observable<ProductType[]> {
    return this.getAllProducts().pipe(
      map((products) =>
        products.filter((product) => product.price >= minPrice && product.price <= maxPrice),
      ),
    );
  }

  sortProducts(
    products: ProductType[],
    sortBy: 'price' | 'title' | 'rating',
    sortOrder: 'asc' | 'desc' = 'asc',
  ): ProductType[] {
    return [...products].sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'rating':
          comparison = (a.rating?.rate || 0) - (b.rating?.rate || 0);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }

  getFeaturedProducts(limit: number = 5): Observable<ProductType[]> {
    return this.getAllProducts().pipe(
      map((products) =>
        products
          .filter((p) => p.rating && p.rating.rate >= 4)
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
          .slice(0, limit),
      ),
    );
  }
}
