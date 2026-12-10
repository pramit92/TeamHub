import { Injectable, signal } from '@angular/core';
import { generateId } from '../utils/helpers';

export type ToastKind = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  kind: ToastKind;
  message: string;
}

/** Global toast notifications, rendered by `<app-toast-container>`. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  success(message: string): void {
    this.show('success', message);
  }
  error(message: string): void {
    this.show('error', message, 6000);
  }
  info(message: string): void {
    this.show('info', message);
  }
  warning(message: string): void {
    this.show('warning', message);
  }

  dismiss(id: string): void {
    this._toasts.update((list) => list.filter((t) => t.id !== id));
  }

  private show(kind: ToastKind, message: string, duration = 3500): void {
    const toast: Toast = { id: generateId('toast'), kind, message };
    this._toasts.update((list) => [...list.slice(-4), toast]);
    setTimeout(() => this.dismiss(toast.id), duration);
  }
}
