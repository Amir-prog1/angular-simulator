import { Routes } from '@angular/router';
import { authGuard } from './features/auth/guards/auth.guard';
import { adminGuard } from './features/auth/guards/admin.guard';
import { postResolver } from './features/posts/post.resolver';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/components/login/login.component')
      .then((m) => m.LoginComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/home-page/home-page.component')
      .then((m) => m.HomePageComponent),
  },
  {
    path: 'users',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./pages/users-page/users-page.component')
      .then((m) => m.UsersPageComponent),
  },
  {
    path: 'posts',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/posts/components/posts/posts.component')
      .then((m) => m.PostsComponent),
  },
  {
    path: 'posts/create',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/posts/components/create-post/create-post.component')
      .then((m) => m.CreatePostComponent),
  },
  {
    path: 'posts/:id',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/posts/components/post-details/post-details.component')
      .then((m) => m.PostDetailsComponent),
    resolve: {
      post: postResolver,
    },
  },
  {
    path: '**',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/not-found-page/not-found-page.component')
      .then((m) => m.NotFoundPageComponent),
  },
];