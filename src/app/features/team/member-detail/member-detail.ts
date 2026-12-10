import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectStore } from '@core/state/project.store';
import { TaskStore } from '@core/state/task.store';
import { UserStore } from '@core/state/user.store';
import { isOverdue } from '@core/utils/helpers';
import { Avatar } from '@shared/components/avatar/avatar';
import { Badge } from '@shared/components/badge/badge';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StatCard } from '@shared/components/stat-card/stat-card';

@Component({
  selector: 'app-member-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RouterLink, PageHeader, Avatar, Badge, Icon, StatCard, EmptyState],
  templateUrl: './member-detail.html',
  styleUrl: './member-detail.scss',
})
export class MemberDetail {
  private readonly users = inject(UserStore);
  private readonly tasks = inject(TaskStore);
  protected readonly projects = inject(ProjectStore);
  protected readonly isOverdue = isOverdue;

  readonly id = input.required<string>();

  protected readonly member = computed(() => this.users.byId(this.id()));
  protected readonly memberProjects = computed(() => this.projects.projectsForUser(this.id()));
  protected readonly memberTasks = computed(() =>
    this.tasks.forAssignee(this.id()).sort(TaskStore.sortByPriority),
  );
  protected readonly openTasks = computed(() =>
    this.memberTasks().filter((t) => t.status !== 'done'),
  );
  protected readonly completedTasks = computed(() =>
    this.memberTasks().filter((t) => t.status === 'done'),
  );
}
