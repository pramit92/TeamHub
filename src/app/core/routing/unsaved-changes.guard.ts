import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';
import { ConfirmDialogService } from '@shared/components/confirm-dialog/confirm-dialog.service';

/** Implemented by any routed component that can hold unsaved edits. */
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

/** Asks for confirmation before leaving a page with unsaved changes. */
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (
  component,
): boolean | Observable<boolean> => {
  if (!component.hasUnsavedChanges()) return true;
  return inject(ConfirmDialogService).confirm({
    title: 'Discard changes?',
    message: 'You have unsaved changes. If you leave now they will be lost.',
    confirmText: 'Discard',
    danger: true,
  });
};
