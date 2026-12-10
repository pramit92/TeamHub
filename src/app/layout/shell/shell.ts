import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { LoadingService } from '@core/services/loading.service';
import { PreferencesService } from '@core/services/preferences.service';
import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';

/** Authenticated application shell: sidebar + topbar + routed content. */
@Component({
  selector: 'app-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Sidebar, Topbar],
  template: `
    @if (loading.isLoading()) {
      <div class="progress" aria-hidden="true"></div>
    }

    <div class="shell" [class.shell--mobile-open]="mobileOpen()">
      <app-sidebar
        class="shell__sidebar"
        [collapsed]="collapsed()"
        (toggle)="toggleSidebar()"
        (navigate)="mobileOpen.set(false)"
      />
      <div class="shell__backdrop" (click)="mobileOpen.set(false)"></div>

      <div class="shell__main">
        <app-topbar (menu)="mobileOpen.set(true)" />
        <main class="shell__content" id="main">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styleUrl: './shell.scss',
})
export class Shell {
  protected readonly loading = inject(LoadingService);
  private readonly prefs = inject(PreferencesService);

  protected readonly collapsed = computed(() => this.prefs.preferences().sidebarCollapsed);
  protected readonly mobileOpen = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.mobileOpen.set(false));
  }

  protected toggleSidebar(): void {
    this.prefs.update({ sidebarCollapsed: !this.collapsed() });
  }
}
