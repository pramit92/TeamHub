# TeamHub — Scalable Angular Workspace Platform

A professional, long-term scalable **Project & Task Management** application built with **Angular 22** (standalone, zoneless, Signals-first) and **Angular CDK**.

Data is currently served from a separate static JSON dataset (`public/data/*.json`) via `HttpClient`, with mutations held in signal-based stores so the entire app is interactive out of the box and ready to swap to a real REST backend with minimal changes.

## Quick Start

```bash
npm install
npm start       # http://localhost:4200
npm run build   # production build
npm run test:ci # run Vitest unit test suite once
```

### Demo Accounts (password: `teamhub123`)

| Role    | Email               | Capabilities                              |
|---------|---------------------|-------------------------------------------|
| Admin   | `pramit@teamhub.io` | Full access (create/edit/delete projects) |
| Manager | `ananya@teamhub.io` | Create/edit/delete projects & tasks       |
| Member  | `rahul@teamhub.io`  | View projects, manage board tasks         |

## Architecture

```text
public/data/                # Static dataset (users, projects, tasks, activities)
src/
├── environments/           # environment.ts & environment.development.ts
├── styles/                 # SCSS design tokens, theme vars, reusable classes
└── app/
    ├── core/               # App-wide singletons & infrastructure
    │   ├── auth/           # AuthService + functional guards (auth, guest, role)
    │   ├── config/         # Typed APP_CONFIG InjectionToken
    │   ├── errors/         # GlobalErrorHandler
    │   ├── interceptors/   # Functional HTTP interceptors (auth, loading, error, latency)
    │   ├── models/         # Domain interfaces & constants
    │   ├── routing/        # PageTitleStrategy + CanDeactivate unsaved-changes guard
    │   ├── services/       # ApiService, StorageService, ThemeService, PreferencesService, Notifications, Loading
    │   └── state/          # Generic EntityStore<T> + domain stores + route resolvers
    ├── layout/             # Authenticated Shell, Sidebar, Topbar
    ├── shared/             # Reusable dumb UI components, directives, pipes, validators
    └── features/           # Lazy-loaded feature domains
        ├── auth/           # Login page
        ├── dashboard/      # KPI stats + @defer'd widgets (chart, progress, activity)
        ├── projects/       # List (grid/list + URL-synced filters), Detail, Create/Edit Form
        ├── tasks/          # Kanban board (CDK Drag-Drop) + Task Dialog (CDK Dialog)
        ├── team/           # Directory + Member Profile
        ├── settings/       # Theme, compact density, board & notification preferences
        └── not-found/      # 404 page
```

## Angular Capabilities Demonstrated

- **Zoneless + OnPush** across every component (`ChangeDetectionStrategy.OnPush`).
- **Signals API**: `signal`, `computed`, `effect`, `linkedSignal`, `input()`, `output()`, `model()`, and RxJS interop (`toSignal`, `toObservable`, `takeUntilDestroyed`).
- **Modern Templates**: `@if`, `@for`, `@switch`, `@let`, `@defer (on viewport / on idle)` with `@placeholder`, and native enter/leave animations (`animate.enter` / `animate.leave`).
- **Routing**: Lazy `loadComponent` & `loadChildren`, functional guards (`canActivate`, `canActivateChild`, `canDeactivate`, `roleGuard`), functional resolvers (`appDataResolver`, `projectResolver`), `withComponentInputBinding()`, `withViewTransitions()`, `withInMemoryScrolling()`, and custom `TitleStrategy`.
- **HTTP & DI**: `provideHttpClient(withFetch(), withInterceptors(...))`, `HttpContextToken`, `InjectionToken` (`APP_CONFIG`), `provideAppInitializer()`, and `GlobalErrorHandler`.
- **Typed Reactive Forms**: `NonNullableFormBuilder`, `FormArray` (dynamic project tags), custom sync validators (`noWhitespace`, `dateRange`), and custom async validator (`unique` project key check).
- **Custom Directives & Pipes**: Structural (`*appHasRole`), attribute (`appAutofocus`, `appClickOutside`, `appTooltip`), and pipes (`initials`, `label`, `relativeTime`, `truncate`).
- **Angular CDK**: Drag-and-drop Kanban columns (`@angular/cdk/drag-drop`) and accessible modals (`@angular/cdk/dialog`).

## Switching to a Real Backend

1. Update `apiUrl` and set `useStaticData: false` in `src/environments/environment*.ts`.
2. Add `POST`/`PATCH`/`DELETE` methods to `ApiService` (`src/app/core/services/api.service.ts`) and call them inside `EntityStore<T>` (`src/app/core/state/entity.store.ts`).
3. Point `AuthService.login()` (`src/app/core/auth/auth.service.ts`) at your authentication endpoint.

No feature components or templates need to change.
