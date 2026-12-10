import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TASK_STATUSES, TaskStatus } from '@core/models';
import { TaskStore } from '@core/state/task.store';
import { LabelPipe } from '@shared/pipes/label.pipe';

const COLORS: Record<TaskStatus, string> = {
  todo: '#94a3b8',
  'in-progress': '#0ea5e9',
  review: '#8b5cf6',
  done: '#10b981',
};

/** Pure-SVG donut chart of tasks by status (no chart library needed). */
@Component({
  selector: 'app-status-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LabelPipe],
  template: `
    <div class="chart">
      <svg viewBox="0 0 42 42" class="donut" role="img" [attr.aria-label]="'Tasks by status, ' + total() + ' total'">
        <circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--surface-muted)" stroke-width="5" />
        @for (seg of segments(); track seg.status) {
          <circle
            cx="21" cy="21" r="15.915" fill="none" stroke-width="5"
            [attr.stroke]="seg.color"
            [attr.stroke-dasharray]="seg.percent + ' ' + (100 - seg.percent)"
            [attr.stroke-dashoffset]="seg.offset"
          />
        }
        <text x="21" y="21" class="donut__total">{{ total() }}</text>
        <text x="21" y="27" class="donut__label">tasks</text>
      </svg>

      <ul class="legend">
        @for (seg of segments(); track seg.status) {
          <li>
            <span class="dot" [style.background]="seg.color"></span>
            {{ seg.status | label }}
            <strong>{{ seg.count }}</strong>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    .chart { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
    .donut { width: 160px; height: 160px; transform: rotate(-90deg); }
    .donut text { transform: rotate(90deg); transform-origin: center; text-anchor: middle; fill: var(--text); }
    .donut__total { font-size: 8px; font-weight: 700; }
    .donut__label { font-size: 3.5px; fill: var(--text-muted) !important; }
    .legend { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5rem; flex: 1; min-width: 140px; }
    .legend li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; }
    .legend strong { margin-left: auto; }
    .dot { width: 10px; height: 10px; border-radius: 3px; }
  `,
})
export class StatusChart {
  private readonly tasks = inject(TaskStore);

  protected readonly total = this.tasks.count;
  protected readonly segments = computed(() => {
    const counts = this.tasks.countByStatus();
    const total = this.total() || 1;
    let cumulative = 0;
    return TASK_STATUSES.map((status) => {
      const percent = (counts[status] / total) * 100;
      const seg = { status, count: counts[status], percent, offset: 100 - cumulative, color: COLORS[status] };
      cumulative += percent;
      return seg;
    });
  });
}
