import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService } from '@core/services/notification.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-toast-container',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="toasts" aria-live="polite">
      @for (toast of notifications.toasts(); track toast.id) {
        <div class="toast toast--{{ toast.kind }}" role="status" animate.enter="toast-in" animate.leave="toast-out">
          <app-icon [name]="toast.kind === 'success' ? 'check' : toast.kind === 'info' ? 'activity' : 'alert'" />
          <span>{{ toast.message }}</span>
          <button class="btn-icon" type="button" (click)="notifications.dismiss(toast.id)" aria-label="Dismiss">
            <app-icon name="x" [size]="14" />
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    .toasts { position: fixed; right: 1rem; bottom: 1rem; display: flex; flex-direction: column; gap: 0.5rem; z-index: 1100; }
    .toast {
      display: flex; align-items: center; gap: 0.6rem; min-width: 280px; max-width: 420px;
      padding: 0.75rem 0.75rem 0.75rem 1rem; border-radius: var(--radius);
      background: var(--surface); border: 1px solid var(--border); border-left: 4px solid var(--accent);
      box-shadow: var(--shadow-lg); font-size: 0.875rem;
    }
    .toast span { flex: 1; }
    .toast--success { --accent: var(--success); }
    .toast--error { --accent: var(--danger); }
    .toast--warning { --accent: var(--warning); }
    .toast--info { --accent: var(--primary); }
    .toast app-icon:first-child { color: var(--accent); }
    .toast-in { animation: slide-in 0.2s ease-out; }
    .toast-out { animation: slide-in 0.15s ease-in reverse; }
    @keyframes slide-in { from { opacity: 0; transform: translateY(8px); } }
  `,
})
export class ToastContainer {
  protected readonly notifications = inject(NotificationService);
}
