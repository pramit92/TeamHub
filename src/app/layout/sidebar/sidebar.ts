import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { APP_CONFIG } from '@core/config/app-config';
import { TaskStore } from '@core/state/task.store';
import { Icon, IconName } from '@shared/components/icon/icon';
import { TooltipDirective } from '@shared/directives/tooltip.directive';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
}

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Icon, TooltipDirective],
  host: { '[class.collapsed]': 'collapsed()' },
  template: `
    <div class="brand">
      <span class="brand__logo">T</span>
      @if (!collapsed()) {
        <span class="brand__name">TeamHub</span>
      }
    </div>

    <nav aria-label="Main">
      @for (item of nav; track item.path) {
        <a
          class="nav-link"
          [routerLink]="item.path"
          routerLinkActive="active"
          [appTooltip]="collapsed() ? item.label : ''"
          (click)="navigate.emit()"
        >
          <app-icon [name]="item.icon" [size]="20" />
          @if (!collapsed()) {
            <span>{{ item.label }}</span>
            @if (item.path === '/board' && openTasks() > 0) {
              <span class="nav-count">{{ openTasks() }}</span>
            }
          }
        </a>
      }
    </nav>

    <div class="sidebar-footer">
      @if (!collapsed()) {
        <span class="muted text-xs">v{{ config.version }}</span>
      }
      <button type="button" class="btn-icon" (click)="toggle.emit()" [attr.aria-label]="collapsed() ? 'Expand sidebar' : 'Collapse sidebar'">
        <app-icon [name]="collapsed() ? 'menu' : 'arrow-left'" />
      </button>
    </div>
  `,
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly config = inject(APP_CONFIG);
  private readonly tasks = inject(TaskStore);
  protected readonly openTasks = computed(() => this.tasks.open().length);

  readonly collapsed = input(false);
  readonly toggle = output<void>();
  readonly navigate = output<void>();

  protected readonly nav: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { label: 'Projects', path: '/projects', icon: 'folder' },
    { label: 'Board', path: '/board', icon: 'board' },
    { label: 'Team', path: '/team', icon: 'users' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ];
}
