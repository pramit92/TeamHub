import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { UserRole } from '../models';
import { NotificationService } from '../services/notification.service';
import { AuthService } from './auth.service';

/** Allows access only to signed-in users; otherwise redirects to /login?returnUrl=... */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  if (auth.isAuthenticated()) return true;
  return inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

/** Keeps signed-in users away from guest-only pages such as /login. */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isAuthenticated() ? inject(Router).createUrlTree(['/dashboard']) : true;
};

/** Factory guard for role-based access: `canMatch: [roleGuard('admin', 'manager')]`. */
export function roleGuard(...roles: UserRole[]): CanMatchFn & CanActivateFn {
  return () => {
    const auth = inject(AuthService);
    if (auth.hasRole(...roles)) return true;
    inject(NotificationService).warning('You do not have permission to access that page.');
    return inject(Router).createUrlTree(['/dashboard']);
  };
}
