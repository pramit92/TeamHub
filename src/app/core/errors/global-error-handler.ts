import { ErrorHandler, Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { APP_CONFIG } from '../config/app-config';
import { NotificationService } from '../services/notification.service';

/**
 * Central place for uncaught errors. HTTP errors are already surfaced by the
 * error interceptor, so only unexpected runtime errors are shown here.
 * Plug a remote logger (Sentry, App Insights, ...) in `report()` later.
 */
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly notifications = inject(NotificationService);
  private readonly config = inject(APP_CONFIG);

  handleError(error: unknown): void {
    if (error instanceof HttpErrorResponse) return;
    this.report(error);
    this.notifications.error('Something went wrong. Please try again.');
  }

  private report(error: unknown): void {
    if (!this.config.production) {
      console.error('[GlobalErrorHandler]', error);
    }
  }
}
