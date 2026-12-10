import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { forkJoin, map } from 'rxjs';
import { Project } from '../models';
import { ActivityStore } from './activity.store';
import { ProjectStore } from './project.store';
import { TaskStore } from './task.store';
import { UserStore } from './user.store';

/** Ensures every core collection is loaded before the authenticated shell renders. */
export const appDataResolver: ResolveFn<boolean> = () =>
  forkJoin([
    inject(UserStore).load(),
    inject(ProjectStore).load(),
    inject(TaskStore).load(),
    inject(ActivityStore).load(),
  ]).pipe(map(() => true));

/** Resolves `:id` to a Project, or redirects to the 404 page when it does not exist. */
export const projectResolver: ResolveFn<Project> = (route) => {
  const store = inject(ProjectStore);
  const router = inject(Router);
  const id = route.paramMap.get('id');
  return store.load().pipe(
    map(() => store.byId(id) ?? new RedirectCommand(router.parseUrl('/not-found'), { skipLocationChange: true })),
  );
};
