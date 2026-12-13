import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter , withComponentInputBinding} from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { errorInterceptor } from '../core/interceptors/error.interceptor';
import { catchError, of } from 'rxjs';
import { AuthInterceptor } from '../core/interceptors/auth.interceptor';
import { AuthCustomService } from '../core/auth/auth-custom.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([errorInterceptor, AuthInterceptor])),
    provideRouter(routes, withComponentInputBinding()),     
    provideAppInitializer(() => {
      const auth = inject(AuthCustomService);
      return auth.refresh().pipe(catchError(() => of(null)));
    })
  ]
};
