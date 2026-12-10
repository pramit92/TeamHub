import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { startWith, switchMap } from 'rxjs';

type MessageFn = (label: string, error: unknown) => string;

const MESSAGES: Record<string, MessageFn> = {
  required: (l) => `${l} is required.`,
  email: () => 'Enter a valid email address.',
  minlength: (l, e) => `${l} must be at least ${(e as { requiredLength: number }).requiredLength} characters.`,
  maxlength: (l, e) => `${l} must be at most ${(e as { requiredLength: number }).requiredLength} characters.`,
  min: (l, e) => `${l} must be at least ${(e as { min: number }).min}.`,
  max: (l, e) => `${l} must be at most ${(e as { max: number }).max}.`,
  pattern: (l) => `${l} has an invalid format.`,
  whitespace: (l) => `${l} cannot be blank.`,
  notUnique: (l) => `${l} is already taken.`,
  dateRange: () => 'Due date must be after the start date.',
};

/**
 * Displays the first validation message of a control once it is touched.
 * Subscribes to `control.events` so it stays correct under zoneless + OnPush.
 */
@Component({
  selector: 'app-field-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (message(); as msg) {
      <p class="field-error" role="alert">{{ msg }}</p>
    }
  `,
})
export class FieldError {
  readonly control = input.required<AbstractControl>();
  readonly label = input('This field');

  private readonly tick = toSignal(
    toObservable(this.control).pipe(switchMap((c) => c.events.pipe(startWith(null)))),
  );

  protected readonly message = computed(() => {
    this.tick();
    const control = this.control();
    if (!control.errors || !control.touched) return null;
    const [key, value] = Object.entries(control.errors)[0];
    return MESSAGES[key]?.(this.label(), value) ?? `${this.label()} is invalid.`;
  });
}
