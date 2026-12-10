import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Page title bar with a projected actions slot: `<div actions>...</div>`. */
@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-header">
      <div>
        <ng-content select="[breadcrumb]" />
        <h1>{{ title() }}</h1>
        @if (subtitle()) {
          <p>{{ subtitle() }}</p>
        }
      </div>
      <div class="page-header__actions">
        <ng-content select="[actions]" />
      </div>
    </header>
  `,
  styles: `
    .page-header { display: flex; flex-wrap: wrap; gap: 1rem; align-items: flex-end; justify-content: space-between; margin-bottom: 1.5rem; }
    h1 { margin: 0; font-size: 1.5rem; letter-spacing: -0.01em; }
    p { margin: 0.25rem 0 0; color: var(--text-muted); }
    .page-header__actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  `,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
