import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home-page/home-page.component')
      .then((m) => m.HomePageComponent),
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/users-page/users-page.component')
      .then((m) => m.UsersPageComponent),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found-page/not-found-page.component')
      .then((m) => m.NotFoundPageComponent),
  },
];