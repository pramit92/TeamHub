import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Shimmer placeholder used in `@defer` / loading blocks. */
@Component({
  selector: 'app-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (line of lines(); track $index) {
      <span class="skeleton" [style.height.px]="height()"></span>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 0.6rem; }
    .skeleton {
      display: block; border-radius: 8px;
      background: linear-gradient(90deg, var(--surface-muted) 25%, var(--border) 50%, var(--surface-muted) 75%);
      background-size: 200% 100%; animation: shimmer 1.2s infinite linear;
    }
    @keyframes shimmer { to { background-position: -200% 0; } }
  `,
})
export class Skeleton {
  readonly count = input(3);
  readonly height = input(16);
  protected readonly lines = computed(() => Array.from({ length: this.count() }));
}
