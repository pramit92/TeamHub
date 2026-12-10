import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { ActivityStore } from '@core/state/activity.store';
import { ProjectStore } from '@core/state/project.store';
import { TaskStore } from '@core/state/task.store';
import { UserStore } from '@core/state/user.store';
import { ActivityFeed } from '@shared/components/activity-feed/activity-feed';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { Skeleton } from '@shared/components/skeleton/skeleton';
import { StatCard } from '@shared/components/stat-card/stat-card';
import { HasRoleDirective } from '@shared/directives/has-role.directive';
import { MyTasks } from './widgets/my-tasks';
import { ProjectProgress } from './widgets/project-progress';
import { StatusChart } from './widgets/status-chart';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    PageHeader,
    StatCard,
    Skeleton,
    Icon,
    ActivityFeed,
    HasRoleDirective,
    StatusChart,
    ProjectProgress,
    MyTasks,
  ],
  templateUrl: './dashboard.html',
  styles: `
    .grid--dashboard { grid-template-columns: 2fr 1fr; align-items: start; }
    @media (max-width: 1100px) { .grid--dashboard { grid-template-columns: 1fr; } }
  `,
})
export class Dashboard {
  private readonly auth = inject(AuthService);
  protected readonly projects = inject(ProjectStore);
  protected readonly tasks = inject(TaskStore);
  protected readonly users = inject(UserStore);
  private readonly activity = inject(ActivityStore);

  protected readonly firstName = computed(() => this.auth.currentUser()?.name.split(' ')[0] ?? '');
  protected readonly greeting = computed(() => {
    const hour = new Date().getHours();
    return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  });
  protected readonly recentActivity = computed(() => this.activity.timeline().slice(0, 8));
  protected readonly completionRate = computed(() => {
    const total = this.tasks.count();
    return total ? Math.round((this.tasks.countByStatus().done / total) * 100) : 0;
  });
}
