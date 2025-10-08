import { Component, inject, signal, OnInit } from '@angular/core';
import { loadCart } from './store';
import { Store } from '@ngrx/store';
import { MainLayout } from './layout/mainlayout/main-layout';

@Component({
  selector: 'ecom-root',
  imports: [MainLayout],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('ecommerce-app');
  private store = inject(Store);

  ngOnInit() {
    this.store.dispatch(loadCart());
  }
}
