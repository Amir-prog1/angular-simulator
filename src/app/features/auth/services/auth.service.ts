import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  map,
  Observable,
  of,
  tap,
} from 'rxjs';
import {
  IAuth,
  IAuthResponse,
  IAuthUser,
  IRefreshResponse,
  IRefreshToken,
} from '../models/auth.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private http: HttpClient = inject(HttpClient);
  private apiUrl: string = 'https://dummyjson.com/auth';
  private accessTokenKey: string = 'accessToken';
  private refreshTokenKey: string = 'refreshToken';

  private currentUserSubject: BehaviorSubject<IAuthUser | null> =
    new BehaviorSubject<IAuthUser | null>(null);

  currentUser$: Observable<IAuthUser | null> =
    this.currentUserSubject.asObservable();

  login(credentials: IAuth): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(
      `${this.apiUrl}/login`,
      credentials,
    ).pipe(
      tap((response: IAuthResponse): void => {
        this.saveTokens(response.accessToken, response.refreshToken);

        this.currentUserSubject.next({
          id: response.id,
          username: response.username,
          email: response.email,
          firstName: response.firstName,
          lastName: response.lastName,
          gender: response.gender,
          image: response.image,
          role: response.role,
        });
      }),
    );
  }

  getCurrentUser(): Observable<IAuthUser> {
    return this.http.get<IAuthUser>(`${this.apiUrl}/me`).pipe(
      tap((user: IAuthUser): void => {
        this.currentUserSubject.next(user);
      }),
    );
  }

  initializeAuth(): Observable<void> {
    const accessToken: string | null = this.getAccessToken();

    if (!accessToken) {
      return of(undefined);
    }

    return this.getCurrentUser().pipe(
      map((): void => undefined),
      catchError((error: HttpErrorResponse | Error): Observable<void> => {
        this.logout();
        return of(undefined);
      }),
    );
  }

  refreshToken(): Observable<IRefreshResponse> {
    const refreshToken: string | null = this.getRefreshToken();

    if (!refreshToken) {
      throw new Error('Refresh token отсутствует');
    }

    return this.http.post<IRefreshResponse>(
      `${this.apiUrl}/refresh`,
      {
        refreshToken,
        expiresInMins: 30,
      } satisfies IRefreshToken,
    ).pipe(
      tap((response: IRefreshResponse): void => {
        this.saveTokens(response.accessToken, response.refreshToken);
      }),
    );
  }

  saveTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(this.accessTokenKey, accessToken);
    localStorage.setItem(this.refreshTokenKey, refreshToken);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.accessTokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  getCurrentUserValue(): IAuthUser | null {
    return this.currentUserSubject.value;
  }

  logout(): void {
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    this.currentUserSubject.next(null);
  }

}