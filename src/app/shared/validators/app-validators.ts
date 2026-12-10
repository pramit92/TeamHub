import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, map, timer } from 'rxjs';

/** Reusable, framework-agnostic form validators. */
export class AppValidators {
  /** Rejects values that are only whitespace. */
  static noWhitespace: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string | null;
    return typeof value === 'string' && value.length > 0 && value.trim().length === 0
      ? { whitespace: true }
      : null;
  };

  /** Group validator: `end` must be on or after `start`. */
  static dateRange(startKey: string, endKey: string): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const start = group.get(startKey)?.value as string | undefined;
      const end = group.get(endKey)?.value as string | undefined;
      return start && end && new Date(end) < new Date(start) ? { dateRange: true } : null;
    };
  }

  /**
   * Async uniqueness check. Simulates a server round-trip (debounced via `timer`)
   * so it can be replaced by a real HTTP lookup with no template changes.
   */
  static unique(existing: () => string[], exclude: () => string | null = () => null): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> =>
      timer(300).pipe(
        map(() => {
          const value = String(control.value ?? '').trim().toLowerCase();
          const skip = exclude()?.toLowerCase();
          const taken = existing().some((v) => v.toLowerCase() === value && v.toLowerCase() !== skip);
          return taken ? { notUnique: true } : null;
        }),
      );
  }
}
