import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { ThemeService } from '@core/services/theme.service';
import { Avatar } from '@shared/components/avatar/avatar';
import { Icon } from '@shared/components/icon/icon';
import { ClickOutsideDirective } from '@shared/directives/click-outside.directive';
import { TooltipDirective } from '@shared/directives/tooltip.directive';
import { LabelPipe } from '@shared/pipes/label.pipe';

@Component({
  selector: 'app-topbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Avatar, Icon, ClickOutsideDirective, TooltipDirective, LabelPipe],
  template: `
    <button type="button" class="btn-icon mobile-only" (click)="menu.emit()" aria-label="Open navigation">
      <app-icon name="menu" />
    </button>

    <div class="spacer"></div>

    <button
      type="button"
      class="btn-icon"
      (click)="theme.toggle()"
      [appTooltip]="theme.resolved() === 'dark' ? 'Light mode' : 'Dark mode'"
    >
      <app-icon [name]="theme.resolved() === 'dark' ? 'sun' : 'moon'" />
    </button>

    @if (auth.currentUser(); as user) {
      <div class="user-menu" (appClickOutside)="menuOpen.set(false)">
        <button type="button" class="user-menu__trigger" (click)="menuOpen.update((o) => !o)" [attr.aria-expanded]="menuOpen()">
          <app-avatar [name]="user.name" [color]="user.avatarColor" size="sm" />
          <span class="user-menu__name">{{ user.name }}</span>
        </button>

        @if (menuOpen()) {
          <div class="user-menu__dropdown" role="menu">
            <div class="user-menu__header">
              <strong>{{ user.name }}</strong>
              <span class="muted text-xs">{{ user.email }} · {{ user.role | label }}</span>
            </div>
            <a role="menuitem" [routerLink]="['/team', user.id]" (click)="menuOpen.set(false)">
              <app-icon name="users" [size]="16" /> My profile
            </a>
            <a role="menuitem" routerLink="/settings" (click)="menuOpen.set(false)">
              <app-icon name="settings" [size]="16" /> Settings
            </a>
            <button type="button" role="menuitem" (click)="auth.logout()">
              <app-icon name="logout" [size]="16" /> Sign out
            </button>
          </div>
        }
      </div>
    }
  `,
  styleUrl: './topbar.scss',
})
export class Topbar {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  protected readonly menuOpen = signal(false);
  readonly menu = output<void>();
}
