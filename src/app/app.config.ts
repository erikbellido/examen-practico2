import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { jwtInterceptor } from './auth/jwt.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // Angular core (sin zone.js)
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),

    // Router
    provideRouter(routes),

    // HTTP + Interceptor JWT
    provideHttpClient(withInterceptors([jwtInterceptor]))
  ]
};
