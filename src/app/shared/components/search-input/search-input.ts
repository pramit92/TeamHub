import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

/** Search box supporting two-way binding: `<app-search-input [(value)]="term" />`. */
@Component({
  selector: 'app-search-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <label class="search">
      <app-icon name="search" [size]="16" />
      <input
        type="search"
        [placeholder]="placeholder()"
        [value]="value()"
        (input)="value.set($any($event.target).value)"
        [attr.aria-label]="placeholder()"
      />
    </label>
  `,
  styles: `
    .search {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0 0.75rem; height: 38px; min-width: 220px;
      border: 1px solid var(--border); border-radius: var(--radius);
      background: var(--surface); color: var(--text-muted);
    }
    .search:focus-within { border-color: var(--primary); box-shadow: var(--focus-ring); }
    input { border: 0; outline: 0; background: transparent; color: var(--text); width: 100%; font: inherit; }
  `,
})
export class SearchInput {
  readonly value = model('');
  readonly placeholder = input('Search…');
}
