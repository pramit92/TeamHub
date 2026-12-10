import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, delay, finalize, retry, throwError, timer } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { APP_CONFIG } from '../config/app-config';
import { LoadingService } from '../services/loading.service';
import { NotificationService } from '../services/notification.service';

/** Opt a request out of the global loading indicator: `new HttpContext().set(SKIP_LOADING, true)`. */
export const SKIP_LOADING = new HttpContextToken<boolean>(() => false);

/** Attaches the bearer token to outgoing requests. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
};

/** Drives the global top progress bar. */
export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_LOADING)) return next(req);
  const loading = inject(LoadingService);
  loading.start();
  return next(req).pipe(finalize(() => loading.stop()));
};

/** Simulates network latency in development (configured via APP_CONFIG). */
export const latencyInterceptor: HttpInterceptorFn = (req, next) => {
  const { mockLatencyMs } = inject(APP_CONFIG);
  return mockLatencyMs > 0 ? next(req).pipe(delay(mockLatencyMs)) : next(req);
};

/** Retries idempotent requests once and maps HTTP failures to user-friendly toasts. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);
  const auth = inject(AuthService);

  return next(req).pipe(
    retry({
      count: req.method === 'GET' ? 1 : 0,
      delay: (error: HttpErrorResponse) => (error.status >= 500 ? timer(500) : throwError(() => error)),
    }),
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        auth.logout();
      } else {
        const message =
          error.status === 0
            ? 'Network error - please check your connection.'
            : error.status === 404
              ? `Resource not found: ${req.url}`
              : `Request failed (${error.status}).`;
        notifications.error(message);
      }
      return throwError(() => error);
    }),
  );
};
