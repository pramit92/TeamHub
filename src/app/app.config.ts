import {
  ApplicationConfig,
  ErrorHandler,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { GlobalErrorHandler } from '@core/errors/global-error-handler';
import {
  authInterceptor,
  errorInterceptor,
  latencyInterceptor,
  loadingInterceptor,
} from '@core/interceptors/http.interceptors';
import { PageTitleStrategy } from '@core/routing/page-title.strategy';
import { ThemeService } from '@core/services/theme.service';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zoneless change detection is the default since Angular v21.
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(), // route params, query params & resolved data -> input()
      withViewTransitions(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      withRouterConfig({ paramsInheritanceStrategy: 'always' }),
    ),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor, loadingInterceptor, errorInterceptor, latencyInterceptor]),
    ),
    { provide: TitleStrategy, useClass: PageTitleStrategy },
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    provideAppInitializer(() => inject(ThemeService).init()),
  ],
};
