import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { delay, of } from 'rxjs';
import { Select } from '@epogram/bdl/select';
import { Button } from '@epogram/bdl/button';
import { BdlButtonGroup } from '@epogram/bdl/button-group';
import {
  FilterMenu,
  FilterAttribute,
  FilterCatalog,
  FilterControlType,
  FilterLocationSource,
  FilterOption,
  FilterSelection,
} from '@epogram/bdl/filter-menu';
import { BdlInput } from '@epogram/bdl/input';

/** Cidades de exemplo por país — o papel da API de geografia, simulado com latência. */
const FAKE_CITIES: Record<string, FilterOption[]> = {
  BR: [
    { value: 'Florianópolis', label: 'Florianópolis, Santa Catarina' },
    { value: 'São Paulo', label: 'São Paulo, São Paulo' },
    { value: 'Salvador', label: 'Salvador, Bahia' },
    { value: 'Santos', label: 'Santos, São Paulo' },
    { value: 'Curitiba', label: 'Curitiba, Paraná' },
  ],
  PT: [
    { value: 'Lisboa', label: 'Lisboa, Lisboa' },
    { value: 'Porto', label: 'Porto, Porto' },
  ],
};

const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const FAKE_LOCATION_SOURCE: FilterLocationSource = {
  defaultCountry: 'BR',
  countries: [
    { value: 'BR', label: 'Brasil' },
    { value: 'PT', label: 'Portugal' },
  ],
  searchCities: (country, query) =>
    of((FAKE_CITIES[country] ?? []).filter((city) => fold(city.label).includes(fold(query)))).pipe(delay(300)),
};

/** Atributos carregados "da API" sob demanda (catálogo attributesSource: 'api'). */
const AVALIACAO_ATTRS: FilterAttribute[] = [
  {
    key: 'nota',
    name: 'Nota mínima',
    control: {
      type: 'radio',
      options: [
        { label: '4 estrelas ou mais', value: '4' },
        { label: '4,5 estrelas ou mais', value: '4.5' },
        { label: '5 estrelas', value: '5' },
      ],
    },
  },
];

/** Catálogos iniciais de exemplo (restauráveis). */
const DEFAULT_CATALOGS: FilterCatalog[] = [
  {
    key: 'tipo',
    label: 'Tipo',
    attributesSource: 'static',
    attributes: [
      {
        key: 'formato',
        name: 'Formato',
        control: {
          type: 'checkbox',
          options: [
            { label: 'Vídeo', value: 'video' },
            { label: 'Artigo', value: 'artigo' },
            { label: 'Podcast', value: 'podcast' },
            { label: 'Curso', value: 'curso' },
          ],
        },
      },
      {
        key: 'nivel',
        name: 'Nível',
        control: {
          type: 'radio',
          options: [
            { label: 'Iniciante', value: 'iniciante' },
            { label: 'Intermediário', value: 'intermediario' },
            { label: 'Avançado', value: 'avancado' },
          ],
        },
      },
      {
        key: 'duracao',
        name: 'Duração',
        control: {
          type: 'select',
          options: [
            { label: 'Até 15 min', value: 'curta' },
            { label: '15–60 min', value: 'media' },
            { label: 'Mais de 1h', value: 'longa' },
          ],
        },
      },
    ],
  },
  {
    key: 'tema',
    label: 'Tema',
    attributesSource: 'static',
    attributes: [
      {
        key: 'area',
        name: 'Área',
        control: {
          type: 'checkbox',
          options: [
            { label: 'Tecnologia', value: 'tech' },
            { label: 'Negócios', value: 'negocios' },
            { label: 'Design', value: 'design' },
            { label: 'Dados', value: 'dados' },
          ],
        },
      },
      {
        key: 'idioma',
        name: 'Idioma',
        control: {
          type: 'radio',
          options: [
            { label: 'Português', value: 'pt' },
            { label: 'Inglês', value: 'en' },
            { label: 'Espanhol', value: 'es' },
          ],
        },
      },
    ],
  },
  // Atributo e opção condicionais + autocomplete: Nível só aparece com Tipo = Treinamento,
  // e as faixas em horas da Duração também. Trocar o Tipo apaga o que ficou escondido.
  {
    key: 'conteudo',
    label: 'Conteúdo',
    attributesSource: 'static',
    attributes: [
      {
        key: 'tipo',
        name: 'Tipo',
        control: {
          type: 'radio',
          options: [
            { label: 'Treinamento', value: 'training' },
            { label: 'Notícias', value: 'news' },
            { label: 'Ajuda', value: 'help' },
          ],
        },
      },
      {
        key: 'nivel',
        name: 'Nível',
        visibleWhen: { attribute: 'tipo', equals: 'training' },
        control: {
          type: 'radio',
          options: [
            { label: 'Iniciante', value: 'beginner' },
            { label: 'Intermediário', value: 'intermediate' },
            { label: 'Avançado', value: 'advanced' },
          ],
        },
      },
      {
        key: 'duracao',
        name: 'Duração do Vídeo',
        control: {
          type: 'radio',
          options: [
            { label: 'Até 1 minuto', value: 'lt1' },
            { label: '1 – 5 minutos', value: '1to5' },
            { label: 'Acima de 30 minutos', value: 'gt30' },
            { label: 'Até 4 horas', value: 'lt4h', visibleWhen: { attribute: 'tipo', equals: 'training' } },
            { label: 'Acima de 40 horas', value: 'gt40h', visibleWhen: { attribute: 'tipo', equals: 'training' } },
          ],
        },
      },
      {
        key: 'tema',
        name: 'Tema',
        control: {
          type: 'autocomplete',
          placeholder: 'Digite um tema',
          options: [
            { label: 'Angular', value: 'Angular' },
            { label: 'Frontend', value: 'Frontend' },
            { label: 'Notícias', value: 'Noticias' },
            { label: 'Serviços', value: 'Servicos' },
            { label: 'Treinamento', value: 'Treinamento' },
          ],
        },
      },
    ],
  },
  {
    key: 'local',
    label: 'Local',
    attributesSource: 'static',
    attributes: [
      {
        key: 'localidade',
        name: 'Localidade',
        control: { type: 'location', placeholder: 'Digite o nome da cidade', options: [] },
      },
    ],
  },
  // Catálogo com atributos carregados sob demanda (demonstra o estado de loading).
  { key: 'avaliacao', label: 'Avaliação', attributesSource: 'api' },
];

/**
 * Cenário do FilterMenu — uso dinâmico em contexto genérico (não-busca) + builder.
 * O usuário pode ADICIONAR novos catálogos (chip + lista) em tempo de execução para
 * testar que o componente é 100% dirigido por dados. `filterChange` mostra o estado.
 */
@Component({
  selector: 'bdl-s-filter-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [FilterMenu, Button, BdlInput, Select, BdlButtonGroup, FormsModule],
  template: `<div class="fm-demo">
    <!-- Builder: adicionar novos filtros dinamicamente -->
    <div class="fm-builder">
      <h3 class="fm-builder__title">Playground</h3>
      <div class="fm-builder__row">
        <bdl-input
          class="fm-builder__name"
          [ngModel]="newLabel()"
          (ngModelChange)="newLabel.set($event)"
          placeholder="Nome do filtro (ex.: Cor)"
          ariaLabel="Nome do filtro"
        />
        <bdl-select
          class="fm-builder__type"
          [options]="typeOptions"
          valueKey="value"
          labelKey="label"
          [clearable]="false"
          [ngModel]="newType()"
          (ngModelChange)="newType.set($event)"
          ariaLabel="Tipo de controle"
        />
      </div>
      <bdl-input
        class="fm-builder__options"
        [ngModel]="newOptions()"
        (ngModelChange)="newOptions.set($event)"
        placeholder="Opções separadas por vírgula (ex.: Azul, Verde, Vermelho)"
        ariaLabel="Opções do filtro"
      />
      <div class="fm-builder__actions">
        <bdl-button kind="primary" [disabled]="!canAdd()" (buttonClick)="addCatalog()"
          >Adicionar filtro</bdl-button
        >
        <bdl-button kind="tertiary" (buttonClick)="restore()">Restaurar exemplo</bdl-button>
        <bdl-button-group mode="checkbox" ariaLabel="Documentação">
          <bdl-button (buttonClick)="showDoc.set(!showDoc())">doc</bdl-button>
        </bdl-button-group>
      </div>
      @if (error()) {
        <span class="fm-builder__error">{{ error() }}</span>
      }

      @if (showDoc()) {
        <div class="fm-doc" role="region" aria-label="Como usar o componente">
          <p class="fm-doc__lead">Como usar o <code>&lt;bdl-filter-menu&gt;</code></p>
          <pre class="fm-doc__code"><code>{{ docCode }}</code></pre>
          <ul class="fm-doc__list">
            <li><code>[catalogs]</code> — lista de <code>FilterCatalog</code> (chips → atributos → opções). Dirige todo o render.</li>
            <li><code>[resultCount]</code> — número exibido no cabeçalho do painel (opcional).</li>
            <li><code>(catalogSelect)</code> — emite o catálogo clicado; use para carregar <code>attributes</code> sob demanda (<code>attributesSource: 'api'</code>).</li>
            <li><code>(filterChange)</code> — emite <code>{{ '{' }} catalog, filters {{ '}' }}</code> a cada seleção; o host decide se persiste (URL/store/etc.).</li>
            <li><code>[activeKey]</code> — o chip que o host considera ativo (ex.: <code>chip=</code> da URL); <code>null</code> = nenhum.</li>
            <li><code>[locationSource]</code> — países e a busca de cidades do controle <code>location</code> (valor <code>BR:Florianópolis</code>).</li>
            <li><code>visibleWhen</code> — no atributo ou na opção: <code>{{ '{' }} attribute: 'tipo', equals: 'training' {{ '}' }}</code>. O valor que fica escondido sai da seleção.</li>
            <li><code>type: 'autocomplete'</code> — escolha de UM item de <code>options</code>, filtrando enquanto se digita; o texto sozinho não vira valor.</li>
          </ul>

          <p class="fm-doc__lead">Adicionar novos tipos de controle (slider, date…)</p>
          <ul class="fm-doc__list">
            <li><strong>1. Modelo</strong> — inclua o tipo em <code>FilterControlType</code> e a config dele (ex.: <code>min/max/step</code> p/ slider, <code>range</code> p/ date).</li>
            <li><strong>2. filter-detail</strong> — adicione um <code>{{ '@' }}case</code> renderizando o controle BDL (<code>bdl-slider</code>, <code>bdl-datepicker</code>) e emitindo <code>valueChange</code>.</li>
            <li><strong>3. selectionLabel</strong> — formate o valor exibido na linha (controles sem <code>options</code>).</li>
          </ul>
          <pre class="fm-doc__code"><code>{{ extendCode }}</code></pre>
          <p class="fm-doc__note">
            Dica: serialize o valor para <code>string</code> (ex.: slider <code>"10-50"</code>, data <code>"2026-06-01"</code>)
            para manter o contrato de <code>filterChange</code> uniforme. O orquestrador
            <code>&lt;bdl-filter-menu&gt;</code> não muda — ele só conhece <code>type</code> genericamente.
          </p>
        </div>
      }
    </div>

    <bdl-filter-menu
      [catalogs]="catalogs()"
      [resultCount]="128"
      [locationSource]="locationSource"
      (catalogSelect)="onCatalogSelect($event)"
      (filterChange)="onFilterChange($event)"
    />

    <div class="fm-demo__out">
      <strong>filterChange →</strong>
      @if (lastSelection(); as sel) {
        <code>{{ sel.catalog }}: {{ json(sel.filters) }}</code>
      } @else {
        <span class="fm-demo__muted">nenhuma seleção ainda — clique num chip, abra um filtro e selecione</span>
      }
    </div>
  </div>`,
  styles: `
    bdl-s-filter-menu .fm-demo { display: flex; flex-direction: column; }

    bdl-s-filter-menu .fm-builder {
      display: flex;
      flex-direction: column;
      gap: var(--bdl-sizing-scale400);
      margin: var(--bdl-sizing-scale600);
      padding: var(--bdl-sizing-scale600);
      border: 1px solid var(--bdl-border-transparent);
      border-radius: var(--bdl-radius-400);
      background: var(--bdl-background-primary);
    }
    bdl-s-filter-menu .fm-builder__title {
      margin: 0;
      font: var(--bdl-font-LabelMedium);
      color: var(--bdl-content-primary);
    }
    bdl-s-filter-menu .fm-builder__row { display: flex; gap: var(--bdl-sizing-scale300); flex-wrap: wrap; align-items: start; }
    bdl-s-filter-menu .fm-builder bdl-input,
    bdl-s-filter-menu .fm-builder bdl-select { display: block; }
    bdl-s-filter-menu .fm-builder__name { flex: 1 1 220px; }
    bdl-s-filter-menu .fm-builder__type { flex: 0 0 240px; }
    bdl-s-filter-menu .fm-builder__options { width: 100%; }
    bdl-s-filter-menu .fm-builder__actions { display: flex; gap: var(--bdl-sizing-scale300); flex-wrap: wrap; }
    bdl-s-filter-menu .fm-builder__error { font: var(--bdl-font-ParagraphXSmall); color: var(--bdl-content-negative); }

    bdl-s-filter-menu .fm-doc {
      display: flex;
      flex-direction: column;
      gap: var(--bdl-sizing-scale400);
      padding: var(--bdl-sizing-scale500);
      border: 1px solid var(--bdl-border-transparent);
      border-radius: var(--bdl-radius-300);
      background: var(--bdl-background-secondary);
    }
    bdl-s-filter-menu .fm-doc__lead { margin: 0; font: var(--bdl-font-LabelMedium); color: var(--bdl-content-primary); }
    bdl-s-filter-menu .fm-doc__code {
      margin: 0;
      padding: var(--bdl-sizing-scale500);
      background: var(--bdl-background-primary);
      border: 1px solid var(--bdl-border-transparent);
      border-radius: var(--bdl-radius-200);
      overflow: auto;
      font: var(--bdl-font-MonoParagraphSmall);
      color: var(--bdl-content-primary);
    }
    bdl-s-filter-menu .fm-doc__list {
      margin: 0;
      padding-left: var(--bdl-sizing-scale600);
      display: flex;
      flex-direction: column;
      gap: var(--bdl-sizing-scale200);
      font: var(--bdl-font-ParagraphSmall);
      color: var(--bdl-content-secondary);
    }
    bdl-s-filter-menu .fm-doc__lead code,
    bdl-s-filter-menu .fm-doc__list code,
    bdl-s-filter-menu .fm-doc__note code {
      font: var(--bdl-font-MonoParagraphSmall);
      background: var(--bdl-background-tertiary);
      padding: 1px 4px;
      border-radius: 2px;
    }
    bdl-s-filter-menu .fm-doc__note {
      margin: 0;
      font: var(--bdl-font-ParagraphSmall);
      color: var(--bdl-content-tertiary);
    }

    bdl-s-filter-menu .fm-demo__out {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: var(--bdl-sizing-scale300);
      padding: var(--bdl-sizing-scale600);
      font: var(--bdl-font-ParagraphSmall);
      color: var(--bdl-content-secondary);
    }
    bdl-s-filter-menu .fm-demo__out code {
      font: var(--bdl-font-MonoParagraphSmall);
      color: var(--bdl-content-primary);
      background: var(--bdl-background-secondary);
      padding: 2px 6px;
      border-radius: var(--bdl-radius-200);
    }
    bdl-s-filter-menu .fm-demo__muted { color: var(--bdl-content-tertiary); }
  `,
})
export class FilterMenuScenario {
  protected readonly catalogs = signal<FilterCatalog[]>(structuredClone(DEFAULT_CATALOGS));
  protected readonly locationSource = FAKE_LOCATION_SOURCE;
  protected readonly lastSelection = signal<FilterSelection | null>(null);

  // Builder state
  protected readonly newLabel = signal('');
  protected readonly newType = signal<FilterControlType>('checkbox');
  protected readonly newOptions = signal('');
  protected readonly error = signal('');
  protected readonly showDoc = signal(false);

  /** Trecho de uso exibido quando o botão "doc" está ativo. */
  protected readonly docCode = `// 1. Catálogos (dados → UI)
catalogs: FilterCatalog[] = [
  { key: 'tipo', label: 'Tipo', attributesSource: 'static', attributes: [
    { key: 'formato', name: 'Formato', control: {
      type: 'checkbox', options: [
        { label: 'Vídeo',  value: 'video' },
        { label: 'Artigo', value: 'artigo' },
      ] } },
  ] },
  // attributesSource: 'api' → carregue attributes no (catalogSelect)
];

// 2. Template
<bdl-filter-menu
  [catalogs]="catalogs()"
  [resultCount]="128"
  (catalogSelect)="onCatalogSelect($event)"
  (filterChange)="onFilterChange($event)" />`;

  /** Trecho de extensão (novos tipos de controle) exibido na doc. */
  protected readonly extendCode = `// 1. model: FilterControlType = '…' | 'slider' | 'date'
//    FilterControl { min?, max?, step?, range? }

// 2. filter-detail.component.ts → novo @case
@case ('slider') {
  <bdl-slider
    [min]="attribute().control.min ?? 0"
    [max]="attribute().control.max ?? 100"
    [step]="attribute().control.step ?? 1"
    [ngModel]="sliderValue()"
    (ngModelChange)="onSliderChange($event)" />
}

// 3. filter-attribute-list → selectionLabel(): formate o valor
//    ex.: slider → '10–50', date → Intl.DateTimeFormat('pt-BR')`;

  /** Opções do seletor de tipo (usa o próprio bdl-select do BDL). */
  protected readonly typeOptions = [
    { label: 'Checkbox (múltipla)', value: 'checkbox' },
    { label: 'Radio (única)', value: 'radio' },
    { label: 'Select (dropdown)', value: 'select' },
    { label: 'Autocomplete (uma, com busca)', value: 'autocomplete' },
  ];

  protected readonly canAdd = computed(
    () => this.newLabel().trim().length > 0 && this._parseOptions().length > 0,
  );

  addCatalog(): void {
    const label = this.newLabel().trim();
    const optionLabels = this._parseOptions();
    if (!label || optionLabels.length === 0) {
      this.error.set('Informe um nome e ao menos uma opção.');
      return;
    }
    this.error.set('');

    const existingKeys = new Set(this.catalogs().map((c) => c.key));
    let key = this._slug(label) || 'filtro';
    let n = 1;
    while (existingKeys.has(key)) key = `${this._slug(label) || 'filtro'}-${++n}`;

    const options = optionLabels.map((lbl, i) => ({
      label: lbl,
      value: this._slug(lbl) || `opt-${i + 1}`,
    }));

    const catalog: FilterCatalog = {
      key,
      label,
      attributesSource: 'static',
      attributes: [{ key: 'opcoes', name: label, control: { type: this.newType(), options } }],
    };

    this.catalogs.update((list) => [...list, catalog]);
    this.newLabel.set('');
    this.newOptions.set('');
  }

  restore(): void {
    this.catalogs.set(structuredClone(DEFAULT_CATALOGS));
    this.lastSelection.set(null);
    this.error.set('');
    this.newLabel.set('');
    this.newOptions.set('');
  }

  onCatalogSelect(catalog: FilterCatalog): void {
    if (catalog.attributes?.length || catalog.attributesSource !== 'api') return;
    // Simula carregamento da API.
    setTimeout(() => {
      this.catalogs.update((list) =>
        list.map((c) => (c.key === catalog.key ? { ...c, attributes: AVALIACAO_ATTRS } : c)),
      );
    }, 700);
  }

  onFilterChange(selection: FilterSelection): void {
    this.lastSelection.set(selection);
  }

  json(value: Record<string, string | string[]>): string {
    return JSON.stringify(value);
  }

  private _parseOptions(): string[] {
    return this.newOptions()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  private _slug(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}
