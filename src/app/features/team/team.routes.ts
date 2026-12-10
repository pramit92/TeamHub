import { Routes } from '@angular/router';

export const TEAM_ROUTES: Routes = [
  {
    path: '',
    title: 'Team',
    loadComponent: () => import('./team-list/team-list').then((m) => m.TeamList),
  },
  {
    path: ':id',
    title: 'Member profile',
    loadComponent: () => import('./member-detail/member-detail').then((m) => m.MemberDetail),
  },
];
