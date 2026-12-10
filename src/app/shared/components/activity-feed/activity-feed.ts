import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Activity } from '@core/models';
import { UserStore } from '@core/state/user.store';
import { RelativeTimePipe } from '../../pipes/relative-time.pipe';
import { Avatar } from '../avatar/avatar';
import { EmptyState } from '../empty-state/empty-state';

@Component({
  selector: 'app-activity-feed',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Avatar, EmptyState, RelativeTimePipe],
  template: `
    <ul class="feed">
      @for (item of activities(); track item.id) {
        @let user = users.byId(item.userId);
        <li>
          <app-avatar [name]="user?.name ?? 'Unknown'" [color]="user?.avatarColor ?? '#94a3b8'" size="sm" />
          <div>
            <p><strong>{{ user?.name ?? 'Someone' }}</strong> {{ item.message }}</p>
            <time class="muted text-xs" [attr.datetime]="item.createdAt">{{ item.createdAt | relativeTime }}</time>
          </div>
        </li>
      } @empty {
        <app-empty-state icon="activity" title="No activity yet" />
      }
    </ul>
  `,
  styles: `
    .feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.9rem; }
    li { display: flex; gap: 0.75rem; align-items: flex-start; }
    p { margin: 0; font-size: 0.875rem; }
  `,
})
export class ActivityFeed {
  protected readonly users = inject(UserStore);
  readonly activities = input.required<Activity[]>();
}
