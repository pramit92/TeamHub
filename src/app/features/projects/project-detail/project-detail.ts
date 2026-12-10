import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Project, TASK_STATUSES } from '@core/models';
import { NotificationService } from '@core/services/notification.service';
import { ActivityStore } from '@core/state/activity.store';
import { ProjectStore } from '@core/state/project.store';
import { TaskStore } from '@core/state/task.store';
import { UserStore } from '@core/state/user.store';
import { isOverdue } from '@core/utils/helpers';
import { ActivityFeed } from '@shared/components/activity-feed/activity-feed';
import { Avatar } from '@shared/components/avatar/avatar';
import { Badge } from '@shared/components/badge/badge';
import { ConfirmDialogService } from '@shared/components/confirm-dialog/confirm-dialog.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { ProgressBar } from '@shared/components/progress-bar/progress-bar';
import { StatCard } from '@shared/components/stat-card/stat-card';
import { HasRoleDirective } from '@shared/directives/has-role.directive';
import { LabelPipe } from '@shared/pipes/label.pipe';

type Tab = 'tasks' | 'members' | 'activity';

@Component({
  selector: 'app-project-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DatePipe,
    RouterLink,
    PageHeader,
    Badge,
    Avatar,
    Icon,
    ProgressBar,
    StatCard,
    EmptyState,
    ActivityFeed,
    HasRoleDirective,
    LabelPipe,
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  private readonly projects = inject(ProjectStore);
  private readonly tasks = inject(TaskStore);
  private readonly activityStore = inject(ActivityStore);
  protected readonly users = inject(UserStore);
  private readonly confirm = inject(ConfirmDialogService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  /** Route param `:id` (component input binding). */
  readonly id = input.required<string>();
  /** Snapshot from `projectResolver`; the live version comes from the store below. */
  readonly resolved = input<Project>(undefined, { alias: 'project' });

  protected readonly project = computed(() => this.projects.byId(this.id()) ?? this.resolved());
  protected readonly tab = signal<Tab>('tasks');
  protected readonly statuses = TASK_STATUSES;
  protected readonly isOverdue = isOverdue;

  protected readonly projectTasks = computed(() =>
    this.tasks.forProject(this.id()).sort(TaskStore.sortByPriority),
  );
  protected readonly progress = computed(() => this.tasks.progressFor(this.id()));
  protected readonly owner = computed(() => this.users.byId(this.project()?.ownerId));
  protected readonly members = computed(() =>
    (this.project()?.memberIds ?? []).map((id) => this.users.byId(id)).filter((u) => !!u),
  );
  protected readonly activity = computed(() =>
    this.activityStore.timeline().filter((a) => a.projectId === this.id()),
  );
  protected readonly points = computed(() => this.projectTasks().reduce((sum, t) => sum + t.estimate, 0));

  protected deleteProject(project: Project): void {
    this.confirm
      .confirm({
        title: `Delete ${project.name}?`,
        message: 'This permanently removes the project and all of its tasks.',
        confirmText: 'Delete project',
        danger: true,
      })
      .subscribe((ok) => {
        if (!ok) return;
        this.tasks.removeForProject(project.id);
        this.projects.remove(project.id);
        this.notifications.success(`Project "${project.name}" deleted.`);
        void this.router.navigate(['/projects']);
      });
  }
}
