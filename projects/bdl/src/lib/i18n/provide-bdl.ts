import { EnvironmentProviders, inject, makeEnvironmentProviders, provideAppInitializer } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { registerTranslator, setBdlLocale } from './bdl-i18n';

export interface BdlConfig {
  /** Locale BCP 47 da tela (`pt-BR`, `en-US`, `es-ES`). Padrão `pt-BR`. */
  locale?: string;
}

/**
 * Liga o BDL ao app: registra o `TranslateService` do app como tradutor dos componentes e
 * define o locale. Use em `bootstrapApplication(..., { providers: [provideBdl({ locale })] })`,
 * depois de `provideTranslateService`.
 */
export function provideBdl(config: BdlConfig = {}): EnvironmentProviders {
  if (config.locale) setBdlLocale(config.locale);
  return makeEnvironmentProviders([
    provideAppInitializer(() => registerTranslator(inject(TranslateService))),
  ]);
}
