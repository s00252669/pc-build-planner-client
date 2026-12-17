import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, switchMap, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthCustomService } from '../auth/auth-custom.service';
import { environment } from '../../environments/environment';

// if a token exists, return a new request with the token attached as a bearer token
function withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}

// Returns true if the URL is one of the auth routes that must NOT trigger a refresh:
// a 401 from login just means a wrong password,
// and a 401 from refresh would send us round in a loop.
function isAuthPath(url: string): boolean {
  const authPaths = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];
  return authPaths.some(path => url.startsWith(`${environment.apiUrl}${path}`));
}

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthCustomService);

  // we don't want to attach our token to a request to any other server
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  return next(withToken(req, authService.token)).pipe(
    catchError((err) => {
      console.log('Request failed ' + err.status);

      if (err.status === 401 && !isAuthPath(req.url)) {
        // The access token has expired (or is missing).
        // Try to get a new one with the refresh token, then send the request again.
        return authService.refresh().pipe(
          catchError(() => {
            // the refresh token has expired too, so the user has to log in again
            authService.logout();
            return throwError(() => err);
          }),
          switchMap(newToken => next(withToken(req, newToken)))
        );
      }
      return throwError(() => err);
    })
  );
};