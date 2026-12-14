import { Routes } from '@angular/router';

export const GROUPS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/groups-list/groups-list-page.component').then(
        (m) => m.GroupsListPageComponent,
      ),
  },
  {
    path: 'mine',
    loadComponent: () =>
      import('./pages/my-groups/my-groups-page.component').then((m) => m.MyGroupsPageComponent),
  },
  {
    path: 'join',
    loadComponent: () =>
      import('./pages/join-group/join-group-page.component').then((m) => m.JoinGroupPageComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/create-group/create-group-page.component').then(
        (m) => m.CreateGroupPageComponent,
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/group-detail/group-detail-page.component').then(
        (m) => m.GroupDetailPageComponent,
      ),
  },
];
