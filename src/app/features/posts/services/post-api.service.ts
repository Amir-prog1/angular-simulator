import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IPost, IPostResponse } from '../models/post.interface';

@Injectable({
  providedIn: 'root',
})
export class PostApiService {

  private http: HttpClient = inject(HttpClient);
  private apiUrl: string = 'https://dummyjson.com/posts';

  getPosts(limit: number, skip: number): Observable<IPostResponse> {
    return this.http.get<IPostResponse>(
      `${this.apiUrl}?limit=${limit}&skip=${skip}`,
    );
  }

  getPostById(id: number): Observable<IPost> {
    return this.http.get<IPost>(`${this.apiUrl}/${id}`);
  }

  createPost(post: Omit<IPost, 'id'>): Observable<IPost> {
    return this.http.post<IPost>(`${this.apiUrl}/add`, post);
  }

  updatePost(id: number, post: Partial<IPost>): Observable<IPost> {
    return this.http.put<IPost>(`${this.apiUrl}/${id}`, post);
  }

  deletePost(id: number): Observable<IPost> {
    return this.http.delete<IPost>(`${this.apiUrl}/${id}`);
  }

}