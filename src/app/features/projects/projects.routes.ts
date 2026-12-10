import { Routes } from '@angular/router';
import { roleGuard } from '@core/auth/auth.guards';
import { unsavedChangesGuard } from '@core/routing/unsaved-changes.guard';
import { projectResolver } from '@core/state/resolvers';

export const PROJECT_ROUTES: Routes = [
  {
    path: '',
    title: 'Projects',
    loadComponent: () => import('./project-list/project-list').then((m) => m.ProjectList),
  },
  {
    path: 'new',
    title: 'New project',
    canActivate: [roleGuard('admin', 'manager')],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./project-form/project-form').then((m) => m.ProjectForm),
  },
  {
    path: ':id',
    title: 'Project',
    resolve: { project: projectResolver },
    loadComponent: () => import('./project-detail/project-detail').then((m) => m.ProjectDetail),
  },
  {
    path: ':id/edit',
    title: 'Edit project',
    canActivate: [roleGuard('admin', 'manager')],
    canDeactivate: [unsavedChangesGuard],
    resolve: { project: projectResolver },
    loadComponent: () => import('./project-form/project-form').then((m) => m.ProjectForm),
  },
];
