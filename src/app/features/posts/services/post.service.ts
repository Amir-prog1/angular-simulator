import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  catchError,
  finalize,
  Observable,
  throwError,
} from 'rxjs';
import { IPost, IPostResponse } from '../models/post.interface';
import { LoaderService } from '../../../services/loader.service';
import { MessageService } from '../../../services/message.service';
import { PostApiService } from './post-api.service';

@Injectable({
  providedIn: 'root',
})
export class PostService {

  private postApiService: PostApiService = inject(PostApiService);
  private loaderService: LoaderService = inject(LoaderService);
  private messageService: MessageService = inject(MessageService);

  getPosts(limit: number, skip: number): Observable<IPostResponse> {
    return this.handleRequest(
      this.postApiService.getPosts(limit, skip),
      'Не удалось загрузить список постов',
    );
  }

  getPostById(id: number): Observable<IPost> {
    return this.handleRequest(
      this.postApiService.getPostById(id),
      'Не удалось загрузить пост',
    );
  }

  createPost(post: Omit<IPost, 'id'>): Observable<IPost> {
    return this.handleRequest(
      this.postApiService.createPost(post),
      'Не удалось создать пост',
    );
  }

  updatePost(id: number, post: Partial<IPost>): Observable<IPost> {
    return this.handleRequest(
      this.postApiService.updatePost(id, post),
      'Не удалось обновить пост',
    );
  }

  deletePost(id: number): Observable<IPost> {
    return this.handleRequest(
      this.postApiService.deletePost(id),
      'Не удалось удалить пост',
    );
  }

  private handleRequest<T>(
    request: Observable<T>,
    errorMessage: string,
  ): Observable<T> {
    this.loaderService.showLoader();

    return request.pipe(
      catchError((error: HttpErrorResponse): Observable<never> => {
        if (error.status < 500 || error.status > 599) {
          this.messageService.showError(errorMessage);
        }

        return throwError((): HttpErrorResponse => error);
      }),
      finalize((): void => {
        this.loaderService.hideLoader();
      }),
    );
  }

}