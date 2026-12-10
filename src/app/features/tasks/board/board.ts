import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { CdkDrag, CdkDragDrop, CdkDragPlaceholder, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { Router } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { TASK_PRIORITIES, TASK_STATUSES, Task, TaskPriority, TaskStatus } from '@core/models';
import { PreferencesService } from '@core/services/preferences.service';
import { ProjectStore } from '@core/state/project.store';
import { TaskStore } from '@core/state/task.store';
import { Badge } from '@shared/components/badge/badge';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SearchInput } from '@shared/components/search-input/search-input';
import { TooltipDirective } from '@shared/directives/tooltip.directive';
import { LabelPipe } from '@shared/pipes/label.pipe';
import { TaskCard } from '../task-card/task-card';
import { TaskDialog, TaskDialogData } from '../task-dialog/task-dialog';

interface BoardColumn {
  status: TaskStatus;
  tasks: Task[];
  points: number;
}

@Component({
  selector: 'app-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CdkDropListGroup,
    CdkDropList,
    CdkDrag,
    CdkDragPlaceholder,
    PageHeader,
    SearchInput,
    Badge,
    Icon,
    TooltipDirective,
    LabelPipe,
    TaskCard,
  ],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  protected readonly projects = inject(ProjectStore);
  private readonly tasks = inject(TaskStore);
  private readonly auth = inject(AuthService);
  private readonly prefs = inject(PreferencesService);
  private readonly dialog = inject(Dialog);
  private readonly router = inject(Router);

  /** Bound from `?project=` query param via withComponentInputBinding. */
  readonly project = input<string>();

  protected readonly priorities = TASK_PRIORITIES;
  protected readonly projectFilter = linkedSignal(() => this.project() ?? 'all');
  protected readonly priorityFilter = signal<TaskPriority | 'all'>('all');
  protected readonly search = signal('');
  protected readonly onlyMine = signal(false);

  protected readonly visibleStatuses = computed<readonly TaskStatus[]>(() =>
    this.prefs.preferences().showCompletedTasks
      ? TASK_STATUSES
      : TASK_STATUSES.filter((s) => s !== 'done'),
  );

  protected readonly filteredTasks = computed(() => {
    const projectId = this.projectFilter();
    const priority = this.priorityFilter();
    const term = this.search().trim().toLowerCase();
    const myId = this.onlyMine() ? this.auth.currentUser()?.id : null;

    return this.tasks
      .entities()
      .filter((t) => projectId === 'all' || t.projectId === projectId)
      .filter((t) => priority === 'all' || t.priority === priority)
      .filter((t) => !myId || t.assigneeId === myId)
      .filter((t) => !term || `${t.key} ${t.title} ${t.tags.join(' ')}`.toLowerCase().includes(term))
      .sort(TaskStore.sortByPriority);
  });

  protected readonly columns = computed<BoardColumn[]>(() => {
    const all = this.filteredTasks();
    return this.visibleStatuses().map((status) => {
      const colTasks = all.filter((t) => t.status === status);
      return {
        status,
        tasks: colTasks,
        points: colTasks.reduce((sum, t) => sum + t.estimate, 0),
      };
    });
  });

  protected setProject(projectId: string): void {
    this.projectFilter.set(projectId);
    void this.router.navigate([], {
      queryParams: { project: projectId === 'all' ? null : projectId },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected setPriority(value: string): void {
    this.priorityFilter.set(value as TaskPriority | 'all');
  }

  protected onDrop(event: CdkDragDrop<TaskStatus, TaskStatus, Task>): void {
    if (event.previousContainer === event.container) return;
    this.tasks.move(event.item.data.id, event.container.data);
  }

  protected openCreate(status: TaskStatus = 'todo'): void {
    const selectedProject = this.projectFilter();
    this.openDialog({
      status,
      projectId: selectedProject === 'all' ? undefined : selectedProject,
    });
  }

  protected openEdit(task: Task): void {
    this.openDialog({ task });
  }

  private openDialog(data: TaskDialogData): void {
    this.dialog.open<boolean, TaskDialogData>(TaskDialog, {
      data,
      panelClass: 'app-dialog-panel',
      backdropClass: 'app-dialog-backdrop',
      ariaModal: true,
    });
  }
}
