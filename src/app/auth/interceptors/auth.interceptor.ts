import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../service/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.token();

  // Only add the token to requests sent to our API.
  const isApiRequest = req.url.startsWith('https://apilb.tridevs.net/api/');
  const isLoginRequest = req.url.includes('/Users/login');

  if (!token || !isApiRequest || isLoginRequest) {
    return next(req);
  }

  const authReq = req.clone({
    setParams: {
      access_token: token,
    },
  });

  return next(authReq);
};
