import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, retry, throwError, timeout } from 'rxjs';
import { API_CONFIG, ERROR_MESSAGES, HTTP_STATUS } from '../constants/api.constant';
import { ApiError } from '../models/api.model';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private http = inject(HttpClient);

  get<T>(
    url: string,
    options?: {
      headers?: HttpHeaders | Record<string, string | string[]>;
      params?: HttpParams | Record<string, string | number | boolean>;
    },
  ): Observable<T> {
    return this.http.get<T>(url, options).pipe(
      timeout(API_CONFIG.TIMEOUT),
      retry(API_CONFIG.RETRY_ATTEMPTS), // ✅ Safe to retry GET requests
      catchError((error) => this.handleError(error)),
    );
  }

  post<T, D>(
    url: string,
    body: D,
    options?: {
      headers?: HttpHeaders | Record<string, string | string[]>;
      params?: HttpParams | Record<string, string | number | boolean>;
    },
  ): Observable<T> {
    return this.http.post<T>(url, body, options).pipe(
      timeout(API_CONFIG.TIMEOUT),
      catchError((error) => this.handleError(error)),
    );
  }

  put<T, D>(
    url: string,
    body: D,
    options?: {
      headers?: HttpHeaders | Record<string, string | string[]>;
      params?: HttpParams | Record<string, string | number | boolean>;
    },
  ): Observable<T> {
    return this.http.put<T>(url, body, options).pipe(
      timeout(API_CONFIG.TIMEOUT),
      catchError((error) => this.handleError(error)),
    );
  }

  patch<T, D>(
    url: string,
    body: D,
    options?: {
      headers?: HttpHeaders | Record<string, string | string[]>;
      params?: HttpParams | Record<string, string | number | boolean>;
    },
  ): Observable<T> {
    return this.http.patch<T>(url, body, options).pipe(
      timeout(API_CONFIG.TIMEOUT),
      catchError((error) => this.handleError(error)),
    );
  }

  delete<T>(
    url: string,
    options?: {
      headers?: HttpHeaders | Record<string, string | string[]>;
      params?: HttpParams | Record<string, string | number | boolean>;
    },
  ): Observable<T> {
    return this.http.delete<T>(url, options).pipe(
      timeout(API_CONFIG.TIMEOUT),
      catchError((error) => this.handleError(error)),
    );
  }

  downloadFile(url: string): Observable<Blob> {
    return this.http.get(url, { responseType: 'blob' }).pipe(
      timeout(60000), // 60 seconds for file downloads
      catchError((error) => this.handleError(error)),
    );
  }

  uploadFile<T>(url: string, formData: FormData): Observable<T> {
    return this.http
      .post<T>(url, formData, {
        reportProgress: true,
      })
      .pipe(
        timeout(120000), // 2 minutes for file uploads
        catchError((error) => this.handleError(error)),
      );
  }

  buildParams(params: Record<string, string | number | boolean>): HttpParams {
    let httpParams = new HttpParams();

    Object.keys(params).forEach((key) => {
      const value = params[key];
      // Only add if value is not null/undefined
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return httpParams;
  }

  buildHeaders(headers: Record<string, string>): HttpHeaders {
    let httpHeaders = new HttpHeaders();

    Object.keys(headers).forEach((key) => {
      httpHeaders = httpHeaders.set(key, headers[key]);
    });

    return httpHeaders;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    const apiError: ApiError = {
      message: this.getUserFriendlyMessage(error),
      status: error.status,
      statusText: error.statusText,
      timestamp: new Date(),
      url: error.url || undefined,
      details: error.error,
    };

    console.error('🚨 API Error:', {
      url: apiError.url,
      status: apiError.status,
      message: apiError.message,
      timestamp: apiError.timestamp,
      details: apiError.details,
    });

    return throwError(() => apiError);
  }

  private getUserFriendlyMessage(error: HttpErrorResponse): string {
    // Client-side or network error
    if (error.error instanceof ErrorEvent) {
      return ERROR_MESSAGES.NETWORK;
    }

    // Server returned error message
    if (error.error?.message && typeof error.error.message === 'string') {
      return error.error.message;
    }

    // Map HTTP status codes to friendly messages
    switch (error.status) {
      case 0:
        return ERROR_MESSAGES.NETWORK;
      case HTTP_STATUS.BAD_REQUEST:
        return ERROR_MESSAGES.BAD_REQUEST;
      case HTTP_STATUS.UNAUTHORIZED:
        return ERROR_MESSAGES.UNAUTHORIZED;
      case HTTP_STATUS.FORBIDDEN:
        return ERROR_MESSAGES.FORBIDDEN;
      case HTTP_STATUS.NOT_FOUND:
        return ERROR_MESSAGES.NOT_FOUND;
      case HTTP_STATUS.TIMEOUT:
      case HTTP_STATUS.GATEWAY_TIMEOUT:
        return ERROR_MESSAGES.TIMEOUT;
      case HTTP_STATUS.CONFLICT:
        return ERROR_MESSAGES.CONFLICT;
      case HTTP_STATUS.INTERNAL_SERVER_ERROR:
      case HTTP_STATUS.BAD_GATEWAY:
      case HTTP_STATUS.SERVICE_UNAVAILABLE:
        return ERROR_MESSAGES.SERVER_ERROR;
      default:
        return ERROR_MESSAGES.UNKNOWN;
    }
  }
}
