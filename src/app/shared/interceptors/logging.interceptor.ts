import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { finalize, tap } from 'rxjs';

type HttpLogData = {
  method: string;
  url: string;
  status: number | null;
  duration: string;
  error: string | null;
};

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  const startedAt: number = Date.now();

  let status: number | null = null;
  let errorMessage: string | null = null;

  return next(req).pipe(
    tap({
      next: (event): void => {
        if (event instanceof HttpResponse) {
          status = event.status;
        }
      },
      error: (error: HttpErrorResponse): void => {
        status = error.status;
        errorMessage = error.message;
      },
    }),
    finalize((): void => {
      const duration: number = Date.now() - startedAt;

      const logData: HttpLogData = {
        method: req.method,
        url: req.urlWithParams,
        status,
        duration: `${duration} ms`,
        error: errorMessage,
      };

      if (errorMessage !== null) {
        console.error('[HTTP ERROR]', logData);
      } else {
        console.log('[HTTP RESPONSE]', logData);
      }
    }),
  );
};