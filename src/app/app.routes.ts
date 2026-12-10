import { Routes } from '@angular/router';
import { authGuard, guestGuard } from '@core/auth/auth.guards';
import { appDataResolver } from '@core/state/resolvers';

/**
 * Top-level routes. Every feature is lazy loaded so the initial bundle only
 * contains the shell; features own their child routes (`*.routes.ts`).
 */
export const routes: Routes = [
  {
    path: 'login',
    title: 'Sign in',
    canActivate: [guestGuard],
    loadComponent: () => import('@features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'not-found',
    title: 'Page not found',
    loadComponent: () => import('@features/not-found/not-found').then((m) => m.NotFound),
  },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    resolve: { ready: appDataResolver },
    loadComponent: () => import('@layout/shell/shell').then((m) => m.Shell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard',
        loadComponent: () => import('@features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'projects',
        loadChildren: () => import('@features/projects/projects.routes').then((m) => m.PROJECT_ROUTES),
      },
      {
        path: 'board',
        title: 'Board',
        loadComponent: () => import('@features/tasks/board/board').then((m) => m.Board),
      },
      {
        path: 'team',
        loadChildren: () => import('@features/team/team.routes').then((m) => m.TEAM_ROUTES),
      },
      {
        path: 'settings',
        title: 'Settings',
        loadComponent: () => import('@features/settings/settings').then((m) => m.Settings),
      },
    ],
  },
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('@features/not-found/not-found').then((m) => m.NotFound),
  },
];
