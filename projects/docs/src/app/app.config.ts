import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeEs from '@angular/common/locales/es';
import localePt from '@angular/common/locales/pt';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideBdl } from '@epogram/bdl';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';

registerLocaleData(localePt, 'pt-BR');
registerLocaleData(localeEs, 'es-ES');

const LOCALE = 'pt-BR';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LOCALE_ID, useValue: LOCALE },
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withViewTransitions()),
    provideHttpClient(),
    provideAnimationsAsync(),
    // Os textos dos componentes vêm do próprio pacote (projects/bdl/src/i18n → /i18n/*.json).
    provideTranslateService({ lang: 'pt', fallbackLang: 'pt' }),
    provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' }),
    provideBdl({ locale: LOCALE }),
  ],
};
