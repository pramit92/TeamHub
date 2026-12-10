import { Injectable, computed, inject } from '@angular/core';
import { PRIORITY_WEIGHT, TASK_STATUSES, Task, TaskStatus } from '../models';
import { generateId, isOverdue } from '../utils/helpers';
import { ActivityStore } from './activity.store';
import { EntityStore } from './entity.store';

export type TaskDraft = Omit<Task, 'id' | 'key' | 'createdAt' | 'updatedAt'>;

export interface ProjectProgress {
  total: number;
  done: number;
  percent: number;
}

const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: 'To do',
  'in-progress': 'In progress',
  review: 'In review',
  done: 'Done',
};

@Injectable({ providedIn: 'root' })
export class TaskStore extends EntityStore<Task> {
  protected readonly resource = 'tasks';
  private readonly activity = inject(ActivityStore);

  readonly open = computed(() => this.entities().filter((t) => t.status !== 'done'));
  readonly overdue = computed(() => this.open().filter((t) => isOverdue(t.dueDate)));

  readonly countByStatus = computed(() => {
    const counts = Object.fromEntries(TASK_STATUSES.map((s) => [s, 0])) as Record<TaskStatus, number>;
    for (const t of this.entities()) counts[t.status]++;
    return counts;
  });

  /** Progress per project, computed once and shared by every consumer. */
  readonly progressByProject = computed(() => {
    const map = new Map<string, ProjectProgress>();
    for (const t of this.entities()) {
      const p = map.get(t.projectId) ?? { total: 0, done: 0, percent: 0 };
      p.total++;
      if (t.status === 'done') p.done++;
      map.set(t.projectId, p);
    }
    for (const p of map.values()) p.percent = Math.round((p.done / p.total) * 100);
    return map;
  });

  progressFor(projectId: string): ProjectProgress {
    return this.progressByProject().get(projectId) ?? { total: 0, done: 0, percent: 0 };
  }

  forProject(projectId: string): Task[] {
    return this.entities().filter((t) => t.projectId === projectId);
  }

  forAssignee(userId: string): Task[] {
    return this.entities().filter((t) => t.assigneeId === userId);
  }

  create(draft: TaskDraft, projectKey: string): Task {
    const now = new Date().toISOString();
    const task = this.add({ ...draft, id: generateId('tsk'), key: this.nextKey(projectKey), createdAt: now, updatedAt: now });
    this.activity.log('task_created', `created ${task.key} "${task.title}"`, task.projectId);
    return task;
  }

  save(id: string, changes: Partial<TaskDraft>): Task | undefined {
    const task = this.update(id, { ...changes, updatedAt: new Date().toISOString() });
    if (task) this.activity.log('task_updated', `updated ${task.key}`, task.projectId);
    return task;
  }

  move(id: string, status: TaskStatus): void {
    const current = this.byId(id);
    if (!current || current.status === status) return;
    this.update(id, { status, updatedAt: new Date().toISOString() });
    this.activity.log('status_changed', `moved ${current.key} to ${STATUS_LABEL[status]}`, current.projectId);
  }

  removeForProject(projectId: string): void {
    this.removeWhere((t) => t.projectId === projectId);
  }

  static sortByPriority(a: Task, b: Task): number {
    return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
  }

  private nextKey(projectKey: string): string {
    const max = this.entities()
      .filter((t) => t.key.startsWith(`${projectKey}-`))
      .reduce((acc, t) => Math.max(acc, Number(t.key.split('-')[1]) || 0), 0);
    return `${projectKey}-${max + 1}`;
  }
}
