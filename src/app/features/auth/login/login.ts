import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, DEMO_PASSWORD } from '@core/auth/auth.service';
import { NotificationService } from '@core/services/notification.service';
import { FieldError } from '@shared/components/field-error/field-error';
import { AutofocusDirective } from '@shared/directives/autofocus.directive';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, FieldError, AutofocusDirective],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notifications = inject(NotificationService);

  /** Bound from the `?returnUrl=` query param via withComponentInputBinding. */
  readonly returnUrl = input<string>();

  protected readonly submitting = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly demoAccounts = [
    { label: 'Admin', email: 'pramit@teamhub.io' },
    { label: 'Manager', email: 'ananya@teamhub.io' },
    { label: 'Member', email: 'rahul@teamhub.io' },
  ];

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  protected fillDemo(email: string): void {
    this.form.patchValue({ email, password: DEMO_PASSWORD });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);

    const { email, password } = this.form.getRawValue();
    this.auth.login({ email, password }).subscribe({
      next: (user) => {
        this.notifications.success(`Welcome back, ${user.name.split(' ')[0]}!`);
        void this.router.navigateByUrl(this.returnUrl() || '/dashboard');
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.submitting.set(false);
      },
    });
  }
}
