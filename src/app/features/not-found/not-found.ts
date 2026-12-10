import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <main class="not-found">
      <div class="card not-found__card">
        <span class="code">404</span>
        <h1>Page not found</h1>
        <p class="muted">The page or resource you requested does not exist or may have been removed.</p>
        <a class="btn btn--primary" routerLink="/dashboard">
          <app-icon name="arrow-left" [size]="16" /> Back to dashboard
        </a>
      </div>
    </main>
  `,
  styles: `
    .not-found {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 1.5rem;
    }
    .not-found__card {
      max-width: 420px;
      text-align: center;
      padding: 2.5rem 2rem;
    }
    .code {
      display: inline-block;
      font-size: 3rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      color: var(--primary);
      line-height: 1;
    }
    h1 { margin: 0.75rem 0 0.5rem; font-size: 1.4rem; }
    p { margin: 0 0 1.5rem; }
  `,
})
export class NotFound {}
