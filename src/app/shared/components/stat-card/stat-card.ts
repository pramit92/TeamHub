import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon, IconName } from '../icon/icon';

@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="card stat">
      <span class="stat__icon" [style.color]="accent()" [style.background]="accent() + '1a'">
        <app-icon [name]="icon()" [size]="20" />
      </span>
      <div>
        <p class="stat__label">{{ label() }}</p>
        <p class="stat__value">{{ value() }}</p>
        @if (hint()) {
          <p class="stat__hint">{{ hint() }}</p>
        }
      </div>
    </div>
  `,
  styles: `
    .stat { display: flex; gap: 1rem; align-items: center; height: 100%; }
    .stat__icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; }
    .stat__label { margin: 0; color: var(--text-muted); font-size: 0.8rem; }
    .stat__value { margin: 0.15rem 0 0; font-size: 1.6rem; font-weight: 700; line-height: 1.1; }
    .stat__hint { margin: 0.2rem 0 0; color: var(--text-muted); font-size: 0.75rem; }
  `,
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly icon = input<IconName>('activity');
  readonly accent = input('#6366f1');
  readonly hint = input<string>();
}
