import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TOKEN_STORAGE } from '@features/identity/application/tokens/identity.tokens';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenStorage = inject(TOKEN_STORAGE);
  const token = tokenStorage.getToken();

  if (!token || req.url.includes('/auth/')) {
    return next(req);
  }

  const authorizedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authorizedReq);
};
