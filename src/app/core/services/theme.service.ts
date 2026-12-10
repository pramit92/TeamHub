import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';

export type ThemeMode = 'light' | 'dark' | 'system';

/** Manages light / dark / system theme and persists the user's choice. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(StorageService);
  private readonly media = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');

  private readonly systemPrefersDark = signal(this.media?.matches ?? false);
  readonly mode = signal<ThemeMode>(this.storage.get<ThemeMode>('theme') ?? 'system');
  readonly resolved = computed<'light' | 'dark'>(() => {
    const mode = this.mode();
    return mode === 'system' ? (this.systemPrefersDark() ? 'dark' : 'light') : mode;
  });

  constructor() {
    this.media?.addEventListener?.('change', (e) => this.systemPrefersDark.set(e.matches));

    effect(() => {
      this.document.documentElement.setAttribute('data-theme', this.resolved());
      this.storage.set('theme', this.mode());
    });
  }

  /** Called from the app initializer so the theme is applied before first paint. */
  init(): void {
    this.document.documentElement.setAttribute('data-theme', this.resolved());
  }

  toggle(): void {
    this.mode.set(this.resolved() === 'dark' ? 'light' : 'dark');
  }
}
