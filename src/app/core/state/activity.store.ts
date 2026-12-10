import { Injectable, computed, inject } from '@angular/core';
import { Activity, ActivityType } from '../models';
import { AuthService } from '../auth/auth.service';
import { generateId } from '../utils/helpers';
import { EntityStore } from './entity.store';

@Injectable({ providedIn: 'root' })
export class ActivityStore extends EntityStore<Activity> {
  protected readonly resource = 'activities';
  private readonly auth = inject(AuthService);

  /** Newest first. */
  readonly timeline = computed(() =>
    [...this.entities()].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

  log(type: ActivityType, message: string, projectId: string | null = null): void {
    const user = this.auth.currentUser();
    if (!user) return;
    this.add({
      id: generateId('act'),
      type,
      message,
      projectId,
      userId: user.id,
      createdAt: new Date().toISOString(),
    });
  }
}
