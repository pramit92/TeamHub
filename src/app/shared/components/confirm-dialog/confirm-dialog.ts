import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { AutofocusDirective } from '../../directives/autofocus.directive';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

@Component({
  selector: 'app-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AutofocusDirective],
  template: `
    <div class="dialog dialog--sm">
      <h2 class="dialog__title">{{ data.title }}</h2>
      <p class="dialog__body">{{ data.message }}</p>
      <div class="dialog__actions">
        <button type="button" class="btn btn--ghost" (click)="ref.close(false)">
          {{ data.cancelText ?? 'Cancel' }}
        </button>
        <button
          type="button"
          class="btn"
          [class.btn--danger]="data.danger"
          [class.btn--primary]="!data.danger"
          (click)="ref.close(true)"
          appAutofocus
        >
          {{ data.confirmText ?? 'Confirm' }}
        </button>
      </div>
    </div>
  `,
})
export class ConfirmDialog {
  protected readonly data = inject<ConfirmDialogData>(DIALOG_DATA);
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
}
