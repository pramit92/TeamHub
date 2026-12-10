import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task } from '@core/models';
import { ProjectStore } from '@core/state/project.store';
import { UserStore } from '@core/state/user.store';
import { isOverdue } from '@core/utils/helpers';
import { Avatar } from '@shared/components/avatar/avatar';
import { Badge } from '@shared/components/badge/badge';
import { Icon } from '@shared/components/icon/icon';

@Component({
  selector: 'app-task-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, Avatar, Badge, Icon],
  template: `
    @let t = task();
    <article
      class="task-card"
      tabindex="0"
      role="button"
      (click)="open.emit(t)"
      (keydown.enter)="open.emit(t)"
      (keydown.space)="$event.preventDefault(); open.emit(t)"
    >
      <div class="task-card__top">
        <span class="task-card__key">
          @if (project(); as p) {
            <span class="dot" [style.background]="p.color"></span>
          }
          {{ t.key }}
        </span>
        <app-badge [value]="t.priority" />
      </div>

      <h3 class="task-card__title">{{ t.title }}</h3>

      @if (t.tags.length) {
        <div class="task-card__tags">
          @for (tag of t.tags; track tag) {
            <span class="tag">{{ tag }}</span>
          }
        </div>
      }

      <div class="task-card__footer">
        <span class="points" [attr.title]="t.estimate + ' story points'">{{ t.estimate }} pts</span>

        @if (t.dueDate) {
          <span class="due" [class.text-danger]="overdue()">
            <app-icon name="clock" [size]="13" /> {{ t.dueDate | date: 'MMM d' }}
          </span>
        }

        <span class="spacer"></span>

        @if (assignee(); as a) {
          <app-avatar [name]="a.name" [color]="a.avatarColor" size="xs" />
        } @else {
          <span class="unassigned" title="Unassigned">?</span>
        }
      </div>
    </article>
  `,
  styleUrl: './task-card.scss',
})
export class TaskCard {
  private readonly users = inject(UserStore);
  private readonly projects = inject(ProjectStore);

  readonly task = input.required<Task>();
  readonly open = output<Task>();

  protected readonly assignee = computed(() => this.users.byId(this.task().assigneeId));
  protected readonly project = computed(() => this.projects.byId(this.task().projectId));
  protected readonly overdue = computed(
    () => this.task().status !== 'done' && isOverdue(this.task().dueDate),
  );
}
