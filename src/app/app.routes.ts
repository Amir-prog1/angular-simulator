import { Routes } from '@angular/router';
import { postResolver } from './features/posts/post.resolver';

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
    path: 'posts',
    loadComponent: () => import('./features/posts/components/posts/posts.component')
      .then((m) => m.PostsComponent),
  },
  {
    path: 'posts/create',
    loadComponent: () => import('./features/posts/components/create-post/create-post.component')
      .then((m) => m.CreatePostComponent),
  },
  {
    path: 'posts/:id',
    loadComponent: () => import('./features/posts/components/post-details/post-details.component')
      .then((m) => m.PostDetailsComponent),
    resolve: {
      post: postResolver,
    },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found-page/not-found-page.component')
      .then((m) => m.NotFoundPageComponent),
  },
];