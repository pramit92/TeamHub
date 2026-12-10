import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';

export interface UserPreferences {
  compactMode: boolean;
  sidebarCollapsed: boolean;
  showCompletedTasks: boolean;
  emailNotifications: boolean;
  weeklyDigest: boolean;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  compactMode: false,
  sidebarCollapsed: false,
  showCompletedTasks: true,
  emailNotifications: true,
  weeklyDigest: false,
};

/** User-level UI preferences, persisted in localStorage. */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly storage = inject(StorageService);
  private readonly document = inject(DOCUMENT);

  private readonly _preferences = signal<UserPreferences>({
    ...DEFAULT_PREFERENCES,
    ...this.storage.get<Partial<UserPreferences>>('preferences'),
  });
  readonly preferences = this._preferences.asReadonly();

  constructor() {
    effect(() => {
      const prefs = this._preferences();
      this.storage.set('preferences', prefs);
      this.document.documentElement.classList.toggle('compact', prefs.compactMode);
    });
  }

  update(changes: Partial<UserPreferences>): void {
    this._preferences.update((p) => ({ ...p, ...changes }));
  }

  reset(): void {
    this._preferences.set(DEFAULT_PREFERENCES);
  }
}
