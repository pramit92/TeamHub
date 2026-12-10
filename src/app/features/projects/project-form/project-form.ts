import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { startWith } from 'rxjs';
import { AuthService } from '@core/auth/auth.service';
import { PROJECT_COLORS, PROJECT_STATUSES, Project, ProjectStatus } from '@core/models';
import { HasUnsavedChanges } from '@core/routing/unsaved-changes.guard';
import { NotificationService } from '@core/services/notification.service';
import { ProjectStore } from '@core/state/project.store';
import { UserStore } from '@core/state/user.store';
import { isoDate } from '@core/utils/helpers';
import { Avatar } from '@shared/components/avatar/avatar';
import { FieldError } from '@shared/components/field-error/field-error';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { AutofocusDirective } from '@shared/directives/autofocus.directive';
import { LabelPipe } from '@shared/pipes/label.pipe';
import { AppValidators } from '@shared/validators/app-validators';

@Component({
  selector: 'app-project-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    PageHeader,
    FieldError,
    Avatar,
    Icon,
    AutofocusDirective,
    LabelPipe,
  ],
  templateUrl: './project-form.html',
  styleUrl: './project-form.scss',
})
export class ProjectForm implements HasUnsavedChanges {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly projects = inject(ProjectStore);
  protected readonly users = inject(UserStore);
  private readonly auth = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  /** Provided by `projectResolver` on `:id/edit`; undefined on `/projects/new`. */
  readonly project = input<Project>();
  protected readonly isEdit = computed(() => !!this.project());

  protected readonly statuses = PROJECT_STATUSES;
  protected readonly colors = PROJECT_COLORS;
  protected readonly tagDraft = signal('');
  private saved = false;

  protected readonly form = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3), AppValidators.noWhitespace]],
      key: [
        '',
        [Validators.required, Validators.pattern(/^[A-Z0-9]{2,6}$/)],
        [AppValidators.unique(() => this.projects.keys(), () => this.project()?.key ?? null)],
      ],
      description: ['', [Validators.required, Validators.minLength(10), AppValidators.noWhitespace]],
      status: ['planning' as ProjectStatus, Validators.required],
      color: [PROJECT_COLORS[0] as string, Validators.required],
      ownerId: [this.auth.currentUser()?.id ?? '', Validators.required],
      memberIds: this.fb.control<string[]>(
        this.auth.currentUser() ? [this.auth.currentUser()!.id] : [],
      ),
      tags: this.fb.array<FormControl<string>>([]),
      startDate: [isoDate(0), Validators.required],
      dueDate: [isoDate(30), Validators.required],
    },
    { validators: AppValidators.dateRange('startDate', 'dueDate') },
  );

  // Track async validation & group status reactively for zoneless change detection.
  protected readonly keyStatus = toSignal(
    this.form.controls.key.statusChanges.pipe(startWith(this.form.controls.key.status)),
  );
  protected readonly formEvents = toSignal(this.form.events.pipe(startWith(null)));

  protected readonly dateRangeError = computed(() => {
    this.formEvents();
    return this.form.hasError('dateRange') && (this.form.controls.dueDate.touched || this.form.touched);
  });

  protected readonly selectedMemberIds = toSignal(
    this.form.controls.memberIds.valueChanges.pipe(startWith(this.form.controls.memberIds.value)),
    { initialValue: this.form.controls.memberIds.value },
  );

  get tagsArray(): FormArray<FormControl<string>> {
    return this.form.controls.tags;
  }

  constructor() {
    effect(() => {
      const existing = this.project();
      if (!existing) return;

      this.form.patchValue({
        name: existing.name,
        key: existing.key,
        description: existing.description,
        status: existing.status,
        color: existing.color,
        ownerId: existing.ownerId,
        memberIds: [...existing.memberIds],
        startDate: existing.startDate,
        dueDate: existing.dueDate,
      });

      this.tagsArray.clear();
      for (const tag of existing.tags) {
        this.tagsArray.push(this.fb.control(tag, Validators.required));
      }
      this.form.markAsPristine();
    });
  }

  hasUnsavedChanges(): boolean {
    return this.form.dirty && !this.saved;
  }

  protected onKeyInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const upper = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (upper !== input.value) {
      this.form.controls.key.setValue(upper);
    }
  }

  protected isMemberSelected(userId: string): boolean {
    return this.selectedMemberIds().includes(userId);
  }

  protected toggleMember(userId: string): void {
    const current = this.form.controls.memberIds.value;
    const next = current.includes(userId)
      ? current.filter((id) => id !== userId)
      : [...current, userId];
    this.form.controls.memberIds.setValue(next);
    this.form.controls.memberIds.markAsDirty();
  }

  protected addTag(): void {
    const clean = this.tagDraft().trim().toLowerCase();
    if (!clean) return;
    if (!this.tagsArray.value.includes(clean)) {
      this.tagsArray.push(this.fb.control(clean, Validators.required));
      this.tagsArray.markAsDirty();
    }
    this.tagDraft.set('');
  }

  protected removeTag(index: number): void {
    this.tagsArray.removeAt(index);
    this.tagsArray.markAsDirty();
  }

  protected submit(): void {
    if (this.form.invalid || this.form.pending) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const existing = this.project();
    this.saved = true;

    if (existing) {
      this.projects.save(existing.id, value);
      this.notifications.success(`Project "${value.name}" updated.`);
      void this.router.navigate(['/projects', existing.id]);
    } else {
      const created = this.projects.create(value);
      this.notifications.success(`Project "${created.name}" created.`);
      void this.router.navigate(['/projects', created.id]);
    }
  }
}
