import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '@core/models';
import { TaskStore } from '@core/state/task.store';
import { UserStore } from '@core/state/user.store';
import { AvatarStack } from '@shared/components/avatar-stack/avatar-stack';
import { Badge } from '@shared/components/badge/badge';
import { Icon } from '@shared/components/icon/icon';
import { ProgressBar } from '@shared/components/progress-bar/progress-bar';
import { TruncatePipe } from '@shared/pipes/truncate.pipe';

@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, DatePipe, Badge, Icon, ProgressBar, AvatarStack, TruncatePipe],
  template: `
    @let p = project();
    <a class="card project-card" [routerLink]="['/projects', p.id]" [style.--accent]="p.color">
      <div class="project-card__top">
        <span class="project-card__key">{{ p.key }}</span>
        <app-badge [value]="p.status" />
      </div>
      <h3>{{ p.name }}</h3>
      <p class="muted text-sm">{{ p.description | truncate: 110 }}</p>

      <div class="project-card__progress">
        <div class="flex text-xs muted">
          <span>{{ progress().done }}/{{ progress().total }} tasks</span>
          <span class="spacer"></span>
          <strong>{{ progress().percent }}%</strong>
        </div>
        <app-progress-bar [value]="progress().percent" [color]="p.color" />
      </div>

      <div class="project-card__footer">
        <app-avatar-stack [users]="members()" />
        <span class="flex text-xs muted"><app-icon name="calendar" [size]="14" /> {{ p.dueDate | date: 'MMM d, y' }}</span>
      </div>
    </a>
  `,
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  private readonly tasks = inject(TaskStore);
  private readonly users = inject(UserStore);

  readonly project = input.required<Project>();

  protected readonly progress = computed(() => this.tasks.progressFor(this.project().id));
  protected readonly members = computed(() =>
    this.project()
      .memberIds.map((id) => this.users.byId(id))
      .filter((u) => !!u),
  );
}
