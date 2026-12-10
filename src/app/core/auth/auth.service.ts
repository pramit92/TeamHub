import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { User, UserRole } from '../models';
import { ApiService } from '../services/api.service';
import { StorageService } from '../services/storage.service';

export interface Credentials {
  email: string;
  password: string;
}

interface Session {
  token: string;
  user: User;
  issuedAt: string;
}

/** Demo password accepted for every user in the static data set. */
export const DEMO_PASSWORD = 'teamhub123';
const SESSION_KEY = 'session';

/**
 * Mock authentication backed by `users.json`.
 * The public API (login/logout/currentUser/hasRole) mirrors what a real
 * token-based auth service would expose, so it can be swapped later.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);
  private readonly router = inject(Router);

  private readonly session = signal<Session | null>(this.storage.get<Session>(SESSION_KEY));

  readonly currentUser = computed(() => this.session()?.user ?? null);
  readonly isAuthenticated = computed(() => this.session() !== null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly role = computed(() => this.currentUser()?.role ?? null);

  login({ email, password }: Credentials): Observable<User> {
    return this.api.get<User[]>('users').pipe(
      map((users) => {
        const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
        if (!user || password !== DEMO_PASSWORD) {
          throw new Error('Invalid email or password.');
        }
        return user;
      }),
      tap((user) => {
        const session: Session = {
          token: btoa(`${user.id}:${Date.now()}`),
          user,
          issuedAt: new Date().toISOString(),
        };
        this.storage.set(SESSION_KEY, session);
        this.session.set(session);
      }),
    );
  }

  logout(): void {
    this.storage.remove(SESSION_KEY);
    this.session.set(null);
    void this.router.navigate(['/login']);
  }

  hasRole(...roles: UserRole[]): boolean {
    const role = this.role();
    return role !== null && roles.includes(role);
  }
}
