import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IPost } from './models/post.interface';
import { PostService } from './services/post.service';

export const postResolver: ResolveFn<IPost> = (route) => {

  const postService: PostService = inject(PostService);
  const id: number = Number(route.paramMap.get('id'));

  return postService.getPostById(id);
};