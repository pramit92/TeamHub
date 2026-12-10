import { Injectable, inject } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Observable, map } from 'rxjs';
import { ConfirmDialog, ConfirmDialogData } from './confirm-dialog';

/** Promise-free, observable confirm dialog: `confirm({...}).subscribe(ok => ...)`. */
@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private readonly dialog = inject(Dialog);

  confirm(data: ConfirmDialogData): Observable<boolean> {
    const ref = this.dialog.open<boolean, ConfirmDialogData>(ConfirmDialog, {
      data,
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaModal: true,
      role: 'alertdialog',
    });
    return ref.closed.pipe(map((result) => result === true));
  }
}
