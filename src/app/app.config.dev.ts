import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { routes } from './app.routes';

/**
 * Development-only app config: pure client-side rendering (no SSR, no
 * client hydration). Used via angular.json `fileReplacements` in the
 * development build so `ng serve` renders a plain SPA.
 *
 * Production (app.config.ts) keeps SSR + provideClientHydration unchanged.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled'
      })
    ),
    provideAnimations(),
    importProvidersFrom(HttpClientModule)
  ]
};
