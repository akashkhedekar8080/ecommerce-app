import { Component } from '@angular/core';
import { ProductListComponent } from '../components/product-list.component';

@Component({
  selector: 'ecom-products-page',
  standalone: true,
  imports: [ProductListComponent],
  template: ` <ecom-product-list></ecom-product-list> `,
  styles: [],
})
export class ProductsPageComponent {}
