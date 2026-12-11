// Tradução e locale do Base Design Language.
//
// Os componentes não conhecem o app: quem os usa registra o tradutor (ngx-translate) e o locale
// uma vez, quando o app abre (`registerTranslator` / `setBdlLocale`, ou `provideBdl`). Daí em
// diante `tr('chave')` devolve o texto. As chaves usadas pelos componentes estão em
// `@epogram/bdl/i18n/{pt,en,es}.json`; o app pode trazê-las nos próprios arquivos ou mesclá-las.
//
// Formatadores são criados na hora de usar (não na carga do módulo): o locale pode ser
// configurado depois que o pacote já foi importado.

import { TranslateService } from '@ngx-translate/core';

let translator: TranslateService | null = null;
let locale = 'pt-BR';
let numberFormat: Intl.NumberFormat | null = null;

/** Registra o tradutor que `tr`/`trCount`/`countText` usam fora de componentes. */
export function registerTranslator(service: TranslateService): void {
  translator = service;
}

/** Define o locale BCP 47 (`pt-BR`, `en-US`, `es-ES`) com que números e nomes de país são escritos. */
export function setBdlLocale(value: string): void {
  locale = value;
  numberFormat = null;
}

/** O locale configurado (padrão `pt-BR`). */
export function bdlLocale(): string {
  return locale;
}

function formatNumber(n: number): string {
  numberFormat ??= new Intl.NumberFormat(locale);
  return numberFormat.format(n);
}

/** O texto da chave no idioma atual (a própria chave, se o tradutor ainda não existe). */
export function tr(key: string, params?: Record<string, unknown>): string {
  return translator ? translator.instant(key, params) : key;
}

/** Texto com contagem: `trCount(3, base)` usa as chaves `base.one` / `base.other` e `{{count}}` formatado. */
export function trCount(count: number | null | undefined, base: string, params: Record<string, unknown> = {}): string {
  const n = Number(count ?? 0);
  return tr(pluralKey(n, base), { ...params, count: formatNumber(n) });
}

/** `pluralKey(1, 'community.stats.topics')` → `'community.stats.topics.one'`. */
export function pluralKey(count: number, base: string): string {
  return `${base}.${count === 1 ? 'one' : 'other'}`;
}

/** `countText(translate, 3, 'community.stats.topics')` → `'3 tópicos'`. */
export function countText(
  translate: TranslateService,
  count: number | null | undefined,
  base: string,
  params: Record<string, unknown> = {},
): string {
  const n = Number(count ?? 0);
  return translate.instant(pluralKey(n, base), { ...params, count: formatNumber(n) });
}
