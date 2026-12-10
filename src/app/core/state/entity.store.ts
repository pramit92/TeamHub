import { Signal, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, of, shareReplay, tap, throwError } from 'rxjs';
import { Entity } from '../models';
import { ApiService } from '../services/api.service';

export type LoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

/**
 * Generic signal-based entity store.
 *
 * - Loads a collection once from the API (static JSON for now) and caches it.
 * - Exposes read-only signals + derived `computed` state.
 * - Provides immutable CRUD helpers. When a backend arrives, add the HTTP call
 *   inside `add/update/remove` and keep the same public API.
 */
export abstract class EntityStore<T extends Entity> {
  protected readonly api = inject(ApiService);
  protected abstract readonly resource: string;

  private readonly _entities = signal<T[]>([]);
  private readonly _status = signal<LoadStatus>('idle');
  private inflight$: Observable<T[]> | null = null;

  readonly entities: Signal<T[]> = this._entities.asReadonly();
  readonly status: Signal<LoadStatus> = this._status.asReadonly();
  readonly loading = computed(() => this._status() === 'loading');
  readonly count = computed(() => this._entities().length);
  readonly entityMap = computed(() => new Map(this._entities().map((e) => [e.id, e] as const)));

  /** Loads the collection (deduplicating concurrent calls). Pass `force` to refetch. */
  load(force = false): Observable<T[]> {
    if (this._status() === 'loaded' && !force) return of(this._entities());
    if (this.inflight$) return this.inflight$;

    this._status.set('loading');
    this.inflight$ = this.api.get<T[]>(this.resource).pipe(
      tap((data) => {
        this._entities.set(data);
        this._status.set('loaded');
      }),
      catchError((err: unknown) => {
        this._status.set('error');
        return throwError(() => err);
      }),
      finalize(() => (this.inflight$ = null)),
      shareReplay({ bufferSize: 1, refCount: false }),
    );
    return this.inflight$;
  }

  byId(id: string | null | undefined): T | undefined {
    return id ? this.entityMap().get(id) : undefined;
  }

  add(entity: T): T {
    this._entities.update((list) => [entity, ...list]);
    return entity;
  }

  update(id: string, changes: Partial<Omit<T, 'id'>>): T | undefined {
    let updated: T | undefined;
    this._entities.update((list) =>
      list.map((e) => (e.id === id ? (updated = { ...e, ...changes } as T) : e)),
    );
    return updated;
  }

  remove(id: string): void {
    this._entities.update((list) => list.filter((e) => e.id !== id));
  }

  protected removeWhere(predicate: (entity: T) => boolean): void {
    this._entities.update((list) => list.filter((e) => !predicate(e)));
  }
}
