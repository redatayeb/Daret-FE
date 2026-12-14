import { Routes } from '@angular/router';
import { authGuard, guestGuard } from '@core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () =>
      import('@features/identity/presentation/identity.routes').then((m) => m.IDENTITY_ROUTES),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/dashboard/presentation/pages/dashboard-page.component').then(
        (m) => m.DashboardPageComponent,
      ),
  },
  {
    path: 'transactions',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/dashboard/presentation/pages/transactions-page.component').then(
        (m) => m.TransactionsPageComponent,
      ),
  },
  {
    path: 'notifications',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/notifications/presentation/pages/notifications-page.component').then(
        (m) => m.NotificationsPageComponent,
      ),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/dashboard/presentation/pages/profile-page.component').then(
        (m) => m.ProfilePageComponent,
      ),
  },
  {
    path: 'settings',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/dashboard/presentation/pages/settings-page.component').then(
        (m) => m.SettingsPageComponent,
      ),
  },
  {
    path: 'groups',
    canActivate: [authGuard],
    loadChildren: () =>
      import('@features/groups/presentation/groups.routes').then((m) => m.GROUPS_ROUTES),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: '**',
    loadComponent: () =>
      import('@core/pages/not-found.component').then((m) => m.NotFoundComponent),
  },
];
