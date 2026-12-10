import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectStore } from '@core/state/project.store';
import { TaskStore } from '@core/state/task.store';
import { ProgressBar } from '@shared/components/progress-bar/progress-bar';

@Component({
  selector: 'app-project-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProgressBar],
  template: `
    <ul class="list">
      @for (row of rows(); track row.project.id) {
        <li>
          <div class="row">
            <a [routerLink]="['/projects', row.project.id]">
              <span class="swatch" [style.background]="row.project.color"></span>{{ row.project.name }}
            </a>
            <span class="muted text-xs">{{ row.progress.done }}/{{ row.progress.total }} · {{ row.progress.percent }}%</span>
          </div>
          <app-progress-bar [value]="row.progress.percent" [color]="row.project.color" />
        </li>
      }
    </ul>
  `,
  styles: `
    .list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1rem; }
    .row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem; font-size: 0.875rem; font-weight: 500; }
    a { color: var(--text); display: inline-flex; align-items: center; gap: 0.5rem; }
    .swatch { width: 10px; height: 10px; border-radius: 3px; }
  `,
})
export class ProjectProgress {
  private readonly projects = inject(ProjectStore);
  private readonly tasks = inject(TaskStore);

  protected readonly rows = computed(() =>
    this.projects
      .entities()
      .filter((p) => p.status !== 'completed')
      .map((project) => ({ project, progress: this.tasks.progressFor(project.id) })),
  );
}
