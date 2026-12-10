import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { InitialsPipe } from '../../pipes/initials.pipe';

@Component({
  selector: 'app-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InitialsPipe],
  template: `
    <span
      class="avatar avatar--{{ size() }}"
      [style.background-color]="color()"
      [attr.title]="name()"
      role="img"
      [attr.aria-label]="name()"
    >
      {{ name() | initials }}
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    .avatar {
      display: inline-grid;
      place-items: center;
      border-radius: 50%;
      color: #fff;
      font-weight: 600;
      letter-spacing: 0.02em;
      box-shadow: 0 0 0 2px var(--surface);
      user-select: none;
    }
    .avatar--xs { width: 22px; height: 22px; font-size: 0.6rem; }
    .avatar--sm { width: 28px; height: 28px; font-size: 0.7rem; }
    .avatar--md { width: 36px; height: 36px; font-size: 0.8rem; }
    .avatar--lg { width: 64px; height: 64px; font-size: 1.3rem; }
  `,
})
export class Avatar {
  readonly name = input.required<string>();
  readonly color = input<string>('var(--primary)');
  readonly size = input<'xs' | 'sm' | 'md' | 'lg'>('md');
}
