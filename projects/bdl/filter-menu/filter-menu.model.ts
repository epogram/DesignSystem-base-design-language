import { Observable } from 'rxjs';

/**
 * Os controles que o menu sabe desenhar.
 *
 * - `autocomplete`: escolha de UM item de uma lista que pode ser longa (Tema, Habilidade,
 *   Empresa). A lista vem inteira em `options` e o campo filtra enquanto se digita. O texto
 *   digitado sozinho não filtra nada: só a escolha vira valor.
 * - `location`: país (padrão do host) + cidade buscada no servidor. O valor é `BR:Florianópolis`.
 */
export type FilterControlType = 'radio' | 'checkbox' | 'select' | 'autocomplete' | 'location';

/**
 * "Só aparece quando o atributo X vale Y". Serve ao atributo inteiro (Nível só com
 * Tipo = Treinamento) e a uma opção (as faixas em horas da Duração, idem).
 */
export interface FilterCondition {
  attribute: string;
  equals: string;
}

export interface FilterOption {
  label: string;
  value: string;
  visibleWhen?: FilterCondition;
  /**
   * Segunda linha da opção no `autocomplete`, e também o que a busca do campo compara. É como
   * o Idioma mostra "English" com "Inglês" embaixo, e acha o inglês por qualquer dos dois.
   */
  description?: string;
}

export interface FilterControl {
  type: FilterControlType;
  options: FilterOption[];
  /** Texto do campo do `autocomplete` e do `location`. */
  placeholder?: string;
}

/** Origem dos atributos: estáticos (já vêm no catálogo) ou carregados sob demanda. */
export type AttributesSource = 'static' | 'api';

export interface FilterAttribute {
  key: string;
  name: string;
  control: FilterControl;
  selectedValue?: string | string[];
  visibleWhen?: FilterCondition;
}

export interface FilterCatalog {
  key: string;
  label: string;
  /** 'api' → o host carrega os `attributes` ao receber (catalogSelect). Default 'static'. */
  attributesSource?: AttributesSource;
  attributes?: FilterAttribute[];
}

/** Estado de seleção emitido pelo FilterMenu (host decide se persiste). */
export interface FilterSelection {
  catalog: string;
  filters: Record<string, string | string[]>;
}

/**
 * De onde o controle `location` tira países e cidades.
 *
 * O menu é do BDL e não conhece a API de geografia: quem conhece é o host, que entrega a
 * lista de países e a função que busca cidades. A cidade volta como opção (`value` = o
 * nome guardado, `label` = o nome com o estado, que distingue os homônimos).
 */
export interface FilterLocationSource {
  defaultCountry: string;
  countries: readonly FilterOption[];
  searchCities: (country: string, query: string) => Observable<FilterOption[]>;
}

/* ── Condições ────────────────────────────────────────────────────────────── */

type SelectedValues = Record<string, string | string[] | undefined>;

/** O valor atual de cada atributo, pela chave. */
export function selectedValuesOf(attributes: readonly FilterAttribute[]): SelectedValues {
  return Object.fromEntries(attributes.map((attribute) => [attribute.key, attribute.selectedValue]));
}

/** A condição vale? Sem condição, sempre. Atributo de várias escolhas vale se contém o valor. */
export function conditionHolds(condition: FilterCondition | undefined, values: SelectedValues): boolean {
  if (!condition) return true;
  const current = values[condition.attribute];
  return Array.isArray(current) ? current.includes(condition.equals) : current === condition.equals;
}

function isEmptyValue(value: string | string[] | undefined): boolean {
  return value == null || value === '' || (Array.isArray(value) && value.length === 0);
}

/**
 * Os atributos como a tela os mostra: só os visíveis, cada um só com as opções visíveis.
 *
 * Avalia contra os valores atuais, então trocar o Tipo esconde Nível na hora.
 */
export function visibleAttributes(attributes: readonly FilterAttribute[]): FilterAttribute[] {
  const values = selectedValuesOf(attributes);
  return attributes
    .filter((attribute) => conditionHolds(attribute.visibleWhen, values))
    .map((attribute) => {
      const options = attribute.control.options.filter((option) => conditionHolds(option.visibleWhen, values));
      return options.length === attribute.control.options.length
        ? attribute
        : { ...attribute, control: { ...attribute.control, options } };
    });
}

/**
 * Tira o valor de tudo o que ficou escondido: o atributo inteiro, ou a opção que deixou de
 * existir. Sem isso a URL continuaria filtrando por um Nível que a tela já não mostra.
 *
 * Repete até estabilizar, porque esconder um atributo pode esconder outro que dependia dele.
 */
export function pruneHiddenValues(attributes: readonly FilterAttribute[]): FilterAttribute[] {
  let current = [...attributes];

  for (let round = 0; round < attributes.length + 1; round++) {
    const values = selectedValuesOf(current);
    let changed = false;

    current = current.map((attribute) => {
      if (isEmptyValue(attribute.selectedValue)) return attribute;

      if (!conditionHolds(attribute.visibleWhen, values)) {
        changed = true;
        return { ...attribute, selectedValue: attribute.control.type === 'checkbox' ? [] : '' };
      }

      const hidden = new Set(
        attribute.control.options
          .filter((option) => !conditionHolds(option.visibleWhen, values))
          .map((option) => option.value),
      );
      if (!hidden.size) return attribute;

      const value = attribute.selectedValue;
      if (Array.isArray(value)) {
        const kept = value.filter((item) => !hidden.has(item));
        if (kept.length === value.length) return attribute;
        changed = true;
        return { ...attribute, selectedValue: kept };
      }
      if (value && hidden.has(value)) {
        changed = true;
        return { ...attribute, selectedValue: '' };
      }
      return attribute;
    });

    if (!changed) break;
  }

  return current;
}

/** Os filtros com valor, no formato que o menu emite. */
export function filtersOf(attributes: readonly FilterAttribute[]): Record<string, string | string[]> {
  const filters: Record<string, string | string[]> = {};
  for (const attribute of attributes) {
    if (isEmptyValue(attribute.selectedValue)) continue;
    filters[attribute.key] = attribute.selectedValue as string | string[];
  }
  return filters;
}

/* ── Localidade ───────────────────────────────────────────────────────────── */

/** `BR:Florianópolis` — o país antes, porque a mesma cidade existe em mais de um país. */
export function encodeLocation(country: string, city: string): string {
  return `${country.trim().toUpperCase()}:${city.trim()}`;
}

/** O inverso de `encodeLocation`. `null` quando o texto não tem o formato. */
export function decodeLocation(value: string | null | undefined): { country: string; city: string } | null {
  const text = String(value ?? '');
  const at = text.indexOf(':');
  if (at < 1) return null;
  const country = text.slice(0, at).trim().toUpperCase();
  const city = text.slice(at + 1).trim();
  return country && city ? { country, city } : null;
}
