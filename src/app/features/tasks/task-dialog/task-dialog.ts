import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@core/auth/auth.service';
import { TASK_PRIORITIES, TASK_STATUSES, Task, TaskPriority, TaskStatus } from '@core/models';
import { NotificationService } from '@core/services/notification.service';
import { ProjectStore } from '@core/state/project.store';
import { TaskStore } from '@core/state/task.store';
import { UserStore } from '@core/state/user.store';
import { ConfirmDialogService } from '@shared/components/confirm-dialog/confirm-dialog.service';
import { FieldError } from '@shared/components/field-error/field-error';
import { Icon } from '@shared/components/icon/icon';
import { AutofocusDirective } from '@shared/directives/autofocus.directive';
import { LabelPipe } from '@shared/pipes/label.pipe';
import { AppValidators } from '@shared/validators/app-validators';

export interface TaskDialogData {
  task?: Task;
  projectId?: string;
  status?: TaskStatus;
}

@Component({
  selector: 'app-task-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, FieldError, Icon, AutofocusDirective, LabelPipe],
  templateUrl: './task-dialog.html',
})
export class TaskDialog {
  protected readonly data = inject<TaskDialogData>(DIALOG_DATA);
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly projects = inject(ProjectStore);
  protected readonly users = inject(UserStore);
  private readonly tasks = inject(TaskStore);
  private readonly auth = inject(AuthService);
  private readonly confirm = inject(ConfirmDialogService);
  private readonly notifications = inject(NotificationService);

  protected readonly statuses = TASK_STATUSES;
  protected readonly priorities = TASK_PRIORITIES;
  protected readonly isEdit = !!this.data.task;

  protected readonly form = this.fb.group({
    title: [
      this.data.task?.title ?? '',
      [Validators.required, Validators.minLength(3), AppValidators.noWhitespace],
    ],
    description: [this.data.task?.description ?? '', [Validators.maxLength(1000)]],
    projectId: [
      {
        value: this.data.task?.projectId ?? this.data.projectId ?? this.projects.entities()[0]?.id ?? '',
        disabled: this.isEdit,
      },
      Validators.required,
    ],
    status: [this.data.task?.status ?? this.data.status ?? ('todo' as TaskStatus), Validators.required],
    priority: [this.data.task?.priority ?? ('medium' as TaskPriority), Validators.required],
    assigneeId: [this.data.task?.assigneeId ?? ''],
    estimate: [this.data.task?.estimate ?? 3, [Validators.required, Validators.min(1), Validators.max(21)]],
    dueDate: [this.data.task?.dueDate ?? ''],
    tags: [this.data.task?.tags.join(', ') ?? ''],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const tags = raw.tags
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    const payload = {
      title: raw.title.trim(),
      description: raw.description.trim(),
      projectId: raw.projectId,
      status: raw.status,
      priority: raw.priority,
      assigneeId: raw.assigneeId || null,
      reporterId: this.data.task?.reporterId ?? this.auth.currentUser()?.id ?? 'u1',
      estimate: Number(raw.estimate),
      dueDate: raw.dueDate || null,
      tags,
    };

    if (this.data.task) {
      this.tasks.save(this.data.task.id, payload);
      this.notifications.success(`Updated ${this.data.task.key}.`);
    } else {
      const project = this.projects.byId(raw.projectId);
      const created = this.tasks.create(payload, project?.key ?? 'TSK');
      this.notifications.success(`Created ${created.key}.`);
    }
    this.ref.close(true);
  }

  protected deleteTask(): void {
    const task = this.data.task;
    if (!task) return;

    this.confirm
      .confirm({
        title: `Delete ${task.key}?`,
        message: `"${task.title}" will be permanently deleted.`,
        confirmText: 'Delete',
        danger: true,
      })
      .subscribe((ok) => {
        if (!ok) return;
        this.tasks.remove(task.id);
        this.notifications.success(`Deleted ${task.key}.`);
        this.ref.close(true);
      });
  }
}
