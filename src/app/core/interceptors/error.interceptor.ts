import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '@core/services/notification.service';
import { AuthFacade } from '@features/identity/application/facades/auth.facade';
import { catchError, throwError } from 'rxjs';

interface ProblemDetail {
  detail?: string;
  title?: string;
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notification = inject(NotificationService);
  const authFacade = inject(AuthFacade);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const problem = error.error as ProblemDetail | null;
        const message =
          problem?.detail ?? problem?.title ?? error.message ?? 'An unexpected error occurred';

        if (error.status === 401 && !req.url.includes('/auth/')) {
          authFacade.clearSession();
          void router.navigate(['/auth/login']);
          notification.showError('Your session expired. Please sign in again.');
        } else if (error.status >= 400) {
          notification.showError(message);
        }

        return throwError(() => new Error(message));
      }
      return throwError(() => error);
    }),
  );
};
