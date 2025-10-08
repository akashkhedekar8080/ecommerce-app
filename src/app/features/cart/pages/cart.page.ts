import { Component } from '@angular/core';
import { CartComponent } from '../components/cart.component';

@Component({
  selector: 'ecom-cart-page',
  standalone: true,
  imports: [CartComponent],
  template: ` <ecom-cart></ecom-cart> `,
  styles: [],
})
export class CartPageComponent {}
