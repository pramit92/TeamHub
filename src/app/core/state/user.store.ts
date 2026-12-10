import { Injectable, computed } from '@angular/core';
import { User } from '../models';
import { EntityStore } from './entity.store';

@Injectable({ providedIn: 'root' })
export class UserStore extends EntityStore<User> {
  protected readonly resource = 'users';

  readonly departments = computed(() =>
    [...new Set(this.entities().map((u) => u.department))].sort(),
  );

  readonly sortedByName = computed(() =>
    [...this.entities()].sort((a, b) => a.name.localeCompare(b.name)),
  );
}
