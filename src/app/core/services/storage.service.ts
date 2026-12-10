import { Injectable } from '@angular/core';

/** Namespaced, JSON-safe wrapper around localStorage. */
@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly prefix = 'teamhub.';

  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable - ignore */
    }
  }

  remove(key: string): void {
    localStorage.removeItem(this.prefix + key);
  }
}
