import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import { INTERCEPTOR_CONFIG } from '../constants/api.constant';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
   const startTime = Date.now();
  const token = localStorage.getItem('ecommerce_token');

  let modifiedReq = req;

  // Check if this URL should skip auth
  const shouldSkipAuth = INTERCEPTOR_CONFIG.SKIP_AUTH_URLS.some(url =>
    req.url.includes(url)
  );

  // Add auth token if exists AND not in skip list
  if (token && !shouldSkipAuth) {
    modifiedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Add Content-Type for JSON requests (skip for FormData)
  if (!modifiedReq.headers.has('Content-Type') && !(modifiedReq.body instanceof FormData)) {
    modifiedReq = modifiedReq.clone({
      setHeaders: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Log in development only
  if (!environment.production) {
    console.log('📤 HTTP Request:', {
      method: modifiedReq.method,
      url: modifiedReq.url,
      hasAuth: modifiedReq.headers.has('Authorization'),
    });
  }

  return next(modifiedReq).pipe(
    finalize(() => {
      const duration = Date.now() - startTime;
      if (!environment.production) {
        console.log(`Completed in ${duration}ms:`, modifiedReq.url);
      }
    })
  );
};
