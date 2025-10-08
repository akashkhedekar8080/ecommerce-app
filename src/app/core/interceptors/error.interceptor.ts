import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Log error for debugging
      console.error('Interceptor caught error:', {
        url: error.url,
        status: error.status,
        message: error.message,
      });

      // Handle specific status codes globally
      switch (error.status) {
        case 401:
          // Unauthorized - redirect to login
          console.warn('Unauthorized access - redirecting to login');
          router.navigate(['/auth/login'], {
            queryParams: { returnUrl: router.url },
          });
          break;

        case 403:
          // Forbidden - redirect to access denied
          console.warn('Forbidden access');
          // router.navigate(['/access-denied']);
          break;

        case 0:
          // Network error - user is offline
          console.error('Network error - Check internet connection');
          // Show offline notification
          break;
      }

      // Re-throw error to be handled by ApiService
      return throwError(() => error);
    }),
  );
};
