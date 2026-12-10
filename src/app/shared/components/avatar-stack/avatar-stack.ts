import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { User } from '@core/models';
import { Avatar } from '../avatar/avatar';

/** Overlapping avatars with a "+N" overflow chip. */
@Component({
  selector: 'app-avatar-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Avatar],
  template: `
    @for (user of visible(); track user.id) {
      <app-avatar [name]="user.name" [color]="user.avatarColor" size="sm" />
    }
    @if (overflow() > 0) {
      <span class="more">+{{ overflow() }}</span>
    }
  `,
  styles: `
    :host { display: inline-flex; align-items: center; }
    :host > *:not(:first-child) { margin-left: -8px; }
    .more {
      display: inline-grid; place-items: center;
      width: 28px; height: 28px; border-radius: 50%;
      background: var(--surface-muted); color: var(--text-muted);
      font-size: 0.7rem; font-weight: 600; box-shadow: 0 0 0 2px var(--surface);
    }
  `,
})
export class AvatarStack {
  readonly users = input.required<User[]>();
  readonly max = input(4);
  protected readonly visible = computed(() => this.users().slice(0, this.max()));
  protected readonly overflow = computed(() => this.users().length - this.max());
}
