import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { PROJECT_STATUSES, Project, ProjectStatus } from '@core/models';
import { ProjectStore } from '@core/state/project.store';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SearchInput } from '@shared/components/search-input/search-input';
import { HasRoleDirective } from '@shared/directives/has-role.directive';
import { TooltipDirective } from '@shared/directives/tooltip.directive';
import { LabelPipe } from '@shared/pipes/label.pipe';
import { ProjectCard } from '../project-card/project-card';

type StatusFilter = ProjectStatus | 'all';
type SortKey = 'name' | 'dueDate' | 'createdAt';

@Component({
  selector: 'app-project-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PageHeader, SearchInput, EmptyState, Icon, ProjectCard, HasRoleDirective, TooltipDirective, LabelPipe],
  templateUrl: './project-list.html',
})
export class ProjectList {
  private readonly store = inject(ProjectStore);
  private readonly router = inject(Router);

  // Query params bound as inputs (withComponentInputBinding) -> shareable, bookmarkable filters.
  readonly status = input<string>();
  readonly q = input<string>();

  protected readonly statuses: StatusFilter[] = ['all', ...PROJECT_STATUSES];
  protected readonly counts = this.store.countByStatus;
  protected readonly total = this.store.count;

  /** linkedSignal: initialised from the URL, but locally writable. */
  protected readonly statusFilter = linkedSignal<StatusFilter>(() => (this.status() as StatusFilter) ?? 'all');
  protected readonly search = linkedSignal(() => this.q() ?? '');
  protected readonly sortBy = signal<SortKey>('name');
  protected readonly view = signal<'grid' | 'list'>('grid');

  /** RxJS interop: debounce keystrokes before filtering. */
  private readonly debouncedSearch = toSignal(
    toObservable(this.search).pipe(debounceTime(250), distinctUntilChanged()),
    { initialValue: '' },
  );

  protected readonly filtered = computed<Project[]>(() => {
    const term = this.debouncedSearch().trim().toLowerCase();
    const status = this.statusFilter();
    const sortBy = this.sortBy();
    return this.store
      .entities()
      .filter((p) => status === 'all' || p.status === status)
      .filter((p) => !term || `${p.name} ${p.key} ${p.tags.join(' ')}`.toLowerCase().includes(term))
      .sort((a, b) => a[sortBy].localeCompare(b[sortBy]));
  });

  protected setStatus(status: StatusFilter): void {
    this.statusFilter.set(status);
    this.syncUrl();
  }

  protected setSearch(term: string): void {
    this.search.set(term);
    this.syncUrl();
  }

  protected setSort(value: string): void {
    this.sortBy.set(value as SortKey);
  }

  protected countFor(status: StatusFilter): number {
    return status === 'all' ? this.total() : this.counts()[status];
  }

  private syncUrl(): void {
    void this.router.navigate([], {
      queryParams: {
        status: this.statusFilter() === 'all' ? null : this.statusFilter(),
        q: this.search() || null,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
