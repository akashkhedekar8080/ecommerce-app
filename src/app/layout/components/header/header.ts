import { Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { Store } from '@ngrx/store';
import { selectCartProductsTotalCount } from '../../../store';
import { toSignal } from '@angular/core/rxjs-interop';
import { HeaderConfig } from '../../../core/models/header-config.model';
import { filter, map, startWith } from 'rxjs/operators';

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

  readonly cartTotal = toSignal(this.store.select(selectCartProductsTotalCount), {
    initialValue: 0,
  });

  private readonly defaultConfig: HeaderConfig = {
    title: 'E-commerce Store',
    showBackButton: false,
    showHomeButton: false,
    showCartButton: true,
  };

  // Convert route changes to signal
  private readonly routeData = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null), // Emit initial value
      map(() => {
        let route = this.activatedRoute;
        while (route.firstChild) {
          route = route.firstChild;
        }
        return route.snapshot.data['headerConfig'] as HeaderConfig | undefined;
      }),
    ),
  );

  // Computed signal that falls back to default config
  readonly headerConfig = computed(() => {
    return this.routeData() || this.defaultConfig;
  });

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
