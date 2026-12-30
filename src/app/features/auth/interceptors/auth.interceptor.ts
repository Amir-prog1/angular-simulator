import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  catchError,
  defer,
  finalize,
  Observable,
  shareReplay,
  switchMap,
  throwError,
} from 'rxjs';
import { IRefreshResponse } from '../models/auth.interface';
import { AuthService } from '../services/auth.service';

let refreshRequest$: Observable<IRefreshResponse> | null = null;

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {

  const authService: AuthService = inject(AuthService);
  const router: Router = inject(Router);

  const accessToken: string | null = authService.getAccessToken();

  const authRequest: HttpRequest<unknown> = accessToken
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
    : req;

  return next(authRequest).pipe(
    catchError((error: HttpErrorResponse): Observable<HttpEvent<unknown>> => {
      const isAuthRequest: boolean =
        req.url.includes('/auth/login') ||
        req.url.includes('/auth/refresh');

      if (error.status !== 401 || isAuthRequest) {
        return throwError((): HttpErrorResponse => error);
      }

      if (!refreshRequest$) {
        refreshRequest$ = defer((): Observable<IRefreshResponse> => {
          return authService.refreshToken();
        }).pipe(
          finalize((): void => {
            refreshRequest$ = null;
          }),
          shareReplay(1),
        );
      }

      return refreshRequest$.pipe(
        switchMap((response: IRefreshResponse): Observable<HttpEvent<unknown>> => {
          const retryRequest: HttpRequest<unknown> = req.clone({
            setHeaders: {
              Authorization: `Bearer ${response.accessToken}`,
            },
          });

          return next(retryRequest);
        }),
        catchError((refreshError: HttpErrorResponse): Observable<never> => {
          authService.logout();
          router.navigate(['/login']);

          return throwError((): HttpErrorResponse => refreshError);
        }),
      );
    }),
  );
};