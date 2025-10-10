import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { Store } from '@ngrx/store';
import { selectCartItemCount } from '../../../store';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { HeaderConfig } from '../../../core/models/header-config.model';

@Component({
  selector: 'ecom-header',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, MatBadgeModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  readonly cartTotal = toSignal(this.store.select(selectCartItemCount), { initialValue: 0 });

  private readonly defaultConfig: HeaderConfig = {
    title: 'E-commerce Store',
    showBackButton: false,
    showHomeButton: false,
    showCartButton: true,
  };
  headerConfig = signal<HeaderConfig>(
    this.activatedRoute.snapshot.data['title'] ?? this.defaultConfig,
  );

  navigateToHome(): void {
    this.router.navigate(['/']);
  }
  navigateToCart(): void {
    this.router.navigate(['/cart']);
  }
  navigateBack(): void {
    const backRoute = this.headerConfig().backRoute;
    if (backRoute) {
      this.router.navigate([backRoute]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
