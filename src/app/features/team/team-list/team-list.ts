import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { USER_ROLES, User, UserRole } from '@core/models';
import { TaskStore } from '@core/state/task.store';
import { UserStore } from '@core/state/user.store';
import { Avatar } from '@shared/components/avatar/avatar';
import { Badge } from '@shared/components/badge/badge';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SearchInput } from '@shared/components/search-input/search-input';
import { LabelPipe } from '@shared/pipes/label.pipe';

@Component({
  selector: 'app-team-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PageHeader, SearchInput, Avatar, Badge, Icon, EmptyState, LabelPipe],
  templateUrl: './team-list.html',
  styleUrl: './team-list.scss',
})
export class TeamList {
  protected readonly users = inject(UserStore);
  private readonly tasks = inject(TaskStore);

  protected readonly roles = USER_ROLES;
  protected readonly search = signal('');
  protected readonly department = signal<string>('all');
  protected readonly role = signal<UserRole | 'all'>('all');

  protected readonly filtered = computed<User[]>(() => {
    const term = this.search().trim().toLowerCase();
    const dept = this.department();
    const role = this.role();
    return this.users
      .sortedByName()
      .filter((u) => dept === 'all' || u.department === dept)
      .filter((u) => role === 'all' || u.role === role)
      .filter(
        (u) =>
          !term ||
          `${u.name} ${u.email} ${u.title} ${u.skills.join(' ')}`.toLowerCase().includes(term),
      );
  });

  protected openCount(userId: string): number {
    return this.tasks.forAssignee(userId).filter((t) => t.status !== 'done').length;
  }

  protected setRole(value: string): void {
    this.role.set(value as UserRole | 'all');
  }
}
