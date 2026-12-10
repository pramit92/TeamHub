import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { TaskStore } from '@core/state/task.store';
import { ProjectStore } from '@core/state/project.store';
import { isOverdue } from '@core/utils/helpers';
import { Badge } from '@shared/components/badge/badge';
import { EmptyState } from '@shared/components/empty-state/empty-state';

@Component({
  selector: 'app-my-tasks',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RouterLink, Badge, EmptyState],
  template: `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr><th>Task</th><th>Project</th><th>Priority</th><th>Status</th><th>Due</th></tr>
        </thead>
        <tbody>
          @for (task of myTasks(); track task.id) {
            <tr>
              <td><span class="muted text-xs">{{ task.key }}</span><br />{{ task.title }}</td>
              <td>
                <a [routerLink]="['/projects', task.projectId]">{{ projects.byId(task.projectId)?.name }}</a>
              </td>
              <td><app-badge [value]="task.priority" /></td>
              <td><app-badge [value]="task.status" /></td>
              <td [class.text-danger]="isOverdue(task.dueDate)">{{ task.dueDate | date: 'MMM d' }}</td>
            </tr>
          }
        </tbody>
      </table>
      @if (myTasks().length === 0) {
        <app-empty-state icon="check" title="You're all caught up" message="No open tasks are assigned to you." />
      }
    </div>
  `,
})
export class MyTasks {
  private readonly auth = inject(AuthService);
  private readonly tasks = inject(TaskStore);
  protected readonly projects = inject(ProjectStore);
  protected readonly isOverdue = isOverdue;

  protected readonly myTasks = computed(() => {
    const userId = this.auth.currentUser()?.id;
    return this.tasks
      .open()
      .filter((t) => t.assigneeId === userId)
      .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'));
  });
}
