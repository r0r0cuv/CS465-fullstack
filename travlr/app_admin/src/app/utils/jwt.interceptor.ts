import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

  const authenticationService = inject(AuthenticationService);
  const token = authenticationService.getToken();

  const isTripApi =
    req.url === 'http://localhost:3000/api/trips' ||
    req.url.startsWith('http://localhost:3000/api/trips/');

  const requiresAuth =
    req.method === 'POST' || req.method === 'PUT';

  if (token && isTripApi && requiresAuth) {

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authReq);
  }

  return next(req);
};