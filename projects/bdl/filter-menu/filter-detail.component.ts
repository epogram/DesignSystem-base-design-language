import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  OnInit,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Subject, of, switchMap } from 'rxjs';
import {
  FilterAttribute,
  FilterLocationSource,
  FilterOption,
  decodeLocation,
  encodeLocation,
} from './filter-menu.model';
import { BdlAutocomplete } from '@epogram/bdl/autocomplete';
import { CheckboxGroup } from '@epogram/bdl/checkbox-group';
import { RadioButton } from '@epogram/bdl/radio-button';
import { Option, Select } from '@epogram/bdl/select';
import { TranslateModule } from '@ngx-translate/core';

/** Quantas sugestões o autocomplete mostra de uma vez. A lista inteira pode ter centenas. */
const AUTOCOMPLETE_LIMIT = 50;

/** Sem acento, sem caixa: quem digita "angular" no celular espera achar "Angular". */
function fold(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * FilterDetail — etapa 1 do FilterMenu: controle de seleção do atributo escolhido
 * + "Redefinir". Reusa os componentes BDL (bdl-checkbox-group, bdl-radio-button,
 * bdl-select, bdl-autocomplete) conforme o tipo. Cópia BDL de @shared/.../filter-detail.
 *
 * No `autocomplete` e no `location` o campo é só busca: o valor muda quando se ESCOLHE
 * uma sugestão. O que está escolhido fica escrito embaixo do campo, porque o texto do
 * campo pode estar no meio de uma nova busca.
 */
@Component({
  selector: 'bdl-filter-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, FormsModule, BdlAutocomplete, CheckboxGroup, RadioButton, Select],
  template: `
    <div class="fd-header">
      <button class="fd-header__back" type="button" [attr.aria-label]="'form.filter.back' | translate: { name: attribute().name }" (click)="back.emit()">
        <span class="material-symbols-rounded" aria-hidden="true">arrow_back</span>
      </button>
      <h2 class="fd-header__title">{{ attribute().name }}</h2>
    </div>

    <div class="fd-body">
      @switch (attribute().control.type) {
        @case ('radio') {
          <div class="fd-radio-list" role="radiogroup" [attr.aria-label]="attribute().name">
            @for (opt of attribute().control.options; track opt.value) {
              <bdl-radio-button
                [checked]="radioValue() === opt.value"
                [ariaLabel]="opt.label"
                (checkedChange)="onRadioChange(opt.value)"
                >{{ opt.label }}</bdl-radio-button
              >
            }
          </div>
        }
        @case ('checkbox') {
          <bdl-checkbox-group
            [options]="attribute().control.options"
            [ngModel]="checkboxValues()"
            (ngModelChange)="onCheckboxChange($event)"
          />
        }
        @case ('select') {
          <bdl-select
            [options]="attribute().control.options"
            valueKey="value"
            labelKey="label"
            [placeholder]="'bdl.selectEllipsis' | translate"
            [ngModel]="selectValue()"
            (ngModelChange)="onSelectChange($event)"
          />
        }
        @case ('autocomplete') {
          <div class="fd-search">
            <bdl-autocomplete
              [options]="autocompleteOptions()"
              [optionLabel]="optionLabel"
              [optionDescription]="optionDescription"
              [optionKey]="optionKey"
              [value]="pickedLabel()"
              [placeholder]="attribute().control.placeholder || ('form.filter.typeToSearch' | translate)"
              [ariaLabel]="attribute().name"
              [debounceMs]="120"
              [emptyText]="'form.filter.noOption' | translate"
              [listboxLabel]="'form.filter.options' | translate"
              (search)="autocompleteTerm.set($event)"
              (optionSelect)="onAutocompleteSelect($event)"
            />
            <p class="fd-picked">
              {{ 'form.filter.selected' | translate }} <strong>{{ pickedLabel() || ('form.filter.none' | translate) }}</strong>
            </p>
          </div>
        }
        @case ('location') {
          @if (locationSource(); as source) {
            <div class="fd-search">
              <div class="fd-search__field">
                <span class="fd-search__label" aria-hidden="true">{{ 'form.country' | translate }}</span>
                <bdl-select
                  type="search"
                  labelKey="label"
                  valueKey="value"
                  [ariaLabel]="'form.country' | translate"
                  [placeholder]="'form.chooseCountry' | translate"
                  [noResultsText]="'form.filter.noCountry' | translate"
                  [clearable]="false"
                  [options]="countryOptions()"
                  [value]="countryValue()"
                  (changed)="onCountryChange($event)"
                />
              </div>
              <div class="fd-search__field">
                <span class="fd-search__label" aria-hidden="true">{{ 'form.city' | translate }}</span>
                <bdl-autocomplete
                  [options]="cityOptions()"
                  [optionLabel]="optionLabel"
                  [optionKey]="optionKey"
                  [isLoading]="citySearching()"
                  [minChars]="2"
                  [value]="cityText()"
                  [placeholder]="attribute().control.placeholder || ('form.filter.cityName' | translate)"
                  [ariaLabel]="'form.city' | translate"
                  [hintText]="'form.filter.typeTwo' | translate"
                  [emptyText]="'form.filter.noCity' | translate"
                  [listboxLabel]="'form.cities' | translate"
                  (search)="onCitySearch($event)"
                  (optionSelect)="onCitySelect($event)"
                />
              </div>
              <p class="fd-picked">
                {{ 'form.filter.selected' | translate }} <strong>{{ pickedLocationLabel() || ('form.filter.noneFem' | translate) }}</strong>
              </p>
            </div>
          } @else {
            <p class="fd-picked">{{ 'form.filter.noCitySearch' | translate }}</p>
          }
        }
      }
    </div>

    <div class="fd-footer">
      <button class="fd-footer__reset" type="button" [attr.aria-label]="'form.filter.resetAria' | translate" (click)="onReset()">{{ 'form.filter.reset' | translate }}</button>
    </div>
  `,
  styles: `
    bdl-filter-detail .fd-header {
      display: flex;
      align-items: center;
      gap: var(--bdl-sizing-scale100);
      padding: var(--bdl-sizing-scale500) var(--bdl-sizing-scale600);
      border-bottom: 1px solid var(--bdl-border-transparent);
    }
    bdl-filter-detail .fd-header__back {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      background: transparent;
      border-radius: 50%;
      cursor: pointer;
      color: var(--bdl-content-primary);
      flex-shrink: 0;
      transition: background var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-filter-detail .fd-header__back:hover { background: var(--bdl-background-secondary); }
    bdl-filter-detail .fd-header__back:focus-visible { outline: 2px solid var(--bdl-destaque); outline-offset: 2px; }
    bdl-filter-detail .fd-header__back .material-symbols-rounded { font-size: 20px; }
    bdl-filter-detail .fd-header__title { font: var(--bdl-font-HeadingXSmall); color: var(--bdl-content-primary); margin: 0; }

    bdl-filter-detail .fd-body { padding: var(--bdl-sizing-scale300) var(--bdl-sizing-scale600); }
    bdl-filter-detail .fd-radio-list { display: flex; flex-direction: column; gap: var(--bdl-sizing-scale100); }

    bdl-filter-detail .fd-search { display: flex; flex-direction: column; gap: var(--bdl-sizing-scale500); max-width: 480px; }
    bdl-filter-detail .fd-search__field { display: flex; flex-direction: column; gap: var(--bdl-sizing-scale200); }
    bdl-filter-detail .fd-search__label { font: var(--bdl-font-LabelSmall); color: var(--bdl-content-primary); }
    bdl-filter-detail .fd-picked { margin: 0; font: var(--bdl-font-ParagraphSmall); color: var(--bdl-content-secondary); }
    bdl-filter-detail .fd-picked strong { color: var(--bdl-content-primary); }

    bdl-filter-detail .fd-footer { display: flex; justify-content: flex-end; padding: var(--bdl-sizing-scale300) var(--bdl-sizing-scale600) var(--bdl-sizing-scale600); }
    bdl-filter-detail .fd-footer__reset {
      background: none;
      border: none;
      font: var(--bdl-font-LabelMedium);
      font-weight: var(--bdl-font-weight-bold);
      /* Texto: o token de leitura. O alias de marca (--bdl-destaque) reprova AA no escuro. */
      color: var(--bdl-content-accent);
      cursor: pointer;
      padding: var(--bdl-sizing-scale100) 0;
      transition: opacity var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-filter-detail .fd-footer__reset:hover { opacity: 0.75; }
    bdl-filter-detail .fd-footer__reset:focus-visible { outline: 2px solid var(--bdl-destaque); outline-offset: 2px; border-radius: 2px; }
  `,
})
export class FilterDetail implements OnInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  readonly attribute = input.required<FilterAttribute>();
  readonly locationSource = input<FilterLocationSource | null>(null);
  readonly back = output<void>();
  readonly valueChange = output<string | string[]>();
  readonly reset = output<void>();

  readonly radioValue = signal('');
  readonly checkboxValues = signal<string[]>([]);
  readonly selectValue = signal('');

  protected readonly optionLabel = (option: FilterOption): string => option.label;
  protected readonly optionKey = (option: FilterOption): string => option.value;
  /** A segunda linha some quando repete o rótulo ("Português" embaixo de "Português" não explica nada). */
  protected readonly optionDescription = (option: FilterOption): string =>
    option.description && option.description !== option.label ? option.description : '';

  // ── autocomplete ──
  protected readonly autocompleteTerm = signal('');
  /** O valor escolhido (não o texto do campo). */
  private readonly picked = signal('');
  protected readonly pickedLabel = computed(() => {
    const value = this.picked();
    if (!value) return '';
    return this.attribute().control.options.find((option) => option.value === value)?.label ?? value;
  });
  protected readonly autocompleteOptions = computed(() => {
    const term = fold(this.autocompleteTerm());
    const options = this.attribute().control.options;
    // O rótulo OU a descrição: "japon" acha "日本語" pelo "Japonês" embaixo dele.
    const matches = term
      ? options.filter(
          (option) => fold(option.label).includes(term) || fold(option.description ?? '').includes(term),
        )
      : options;
    return matches.slice(0, AUTOCOMPLETE_LIMIT);
  });

  // ── location ──
  private readonly country = signal('');
  private readonly city = signal('');
  protected readonly cityText = signal('');
  protected readonly cityOptions = signal<FilterOption[]>([]);
  protected readonly citySearching = signal(false);
  private readonly cityQueries = new Subject<{ country: string; query: string }>();

  protected readonly countryOptions = computed(() => [...(this.locationSource()?.countries ?? [])]);
  protected readonly countryValue = computed<Option[]>(() => {
    const code = this.country();
    const found = this.countryOptions().find((option) => option.value === code);
    return found ? [{ value: found.value, label: found.label }] : [];
  });
  protected readonly pickedLocationLabel = computed(() => {
    const city = this.city();
    if (!city) return '';
    const country = this.countryOptions().find((option) => option.value === this.country());
    return `${city}, ${country?.label ?? this.country()}`;
  });

  constructor() {
    // A resposta mais recente vence: digitar rápido não deixa a busca anterior chegar
    // depois e trocar a lista embaixo de quem está escolhendo.
    this.cityQueries
      .pipe(
        switchMap(({ country, query }) => {
          const source = this.locationSource();
          return source && country && query.length >= 2 ? source.searchCities(country, query) : of([]);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((cities) => {
        this.cityOptions.set(cities);
        this.citySearching.set(false);
      });

    // O foco entra no controle do atributo, e não no topo da página. Na Localidade ele vai
    // direto para a CIDADE: o país já vem escolhido, e focar o seletor de país (que é de busca)
    // abriria a lista de países por cima da de cidades.
    afterNextRender(
      () => {
        const root = this.host.nativeElement;
        const target =
          root.querySelector<HTMLElement>('.fd-body .bdl-autocomplete__input:not([disabled])') ??
          root.querySelector<HTMLElement>(
            '.fd-body input:not([disabled]), .fd-body button:not([disabled]), .fd-body [tabindex="0"]',
          );
        target?.focus();
      },
      { injector: this.injector },
    );
  }

  ngOnInit(): void {
    const current = this.attribute().selectedValue;
    const type = this.attribute().control.type;

    if (type === 'radio' || type === 'select') {
      this.radioValue.set((current as string) ?? '');
      this.selectValue.set((current as string) ?? '');
    } else if (type === 'checkbox') {
      this.checkboxValues.set((current as string[]) ?? []);
    } else if (type === 'autocomplete') {
      this.picked.set(typeof current === 'string' ? current : '');
    } else if (type === 'location') {
      const place = decodeLocation(typeof current === 'string' ? current : '');
      this.country.set(place?.country ?? this.locationSource()?.defaultCountry ?? '');
      this.city.set(place?.city ?? '');
      this.cityText.set(place?.city ?? '');
    }
  }

  onRadioChange(value: string): void {
    this.radioValue.set(value);
    this.valueChange.emit(value);
  }

  onCheckboxChange(values: string[]): void {
    this.checkboxValues.set(values);
    this.valueChange.emit(values);
  }

  onSelectChange(value: string): void {
    this.selectValue.set(value);
    this.valueChange.emit(value);
  }

  protected onAutocompleteSelect(option: FilterOption): void {
    this.picked.set(option.value);
    this.valueChange.emit(option.value);
  }

  protected onCountryChange(options: Option[]): void {
    const code = String(options[0]?.['value'] ?? '');
    if (!code || code === this.country()) return;
    this.country.set(code);
    this.cityOptions.set([]);
    this.cityText.set('');
    // A cidade escolhida era do país anterior: ela deixa de valer.
    if (this.city()) {
      this.city.set('');
      this.valueChange.emit('');
    }
  }

  protected onCitySearch(query: string): void {
    this.citySearching.set(query.trim().length >= 2);
    this.cityQueries.next({ country: this.country(), query: query.trim() });
  }

  protected onCitySelect(option: FilterOption): void {
    this.city.set(option.value);
    this.cityText.set(option.label);
    this.valueChange.emit(encodeLocation(this.country(), option.value));
  }

  onReset(): void {
    const type = this.attribute().control.type;
    if (type === 'checkbox') {
      this.checkboxValues.set([]);
    } else if (type === 'autocomplete') {
      this.picked.set('');
      this.autocompleteTerm.set('');
    } else if (type === 'location') {
      this.city.set('');
      this.cityText.set('');
      this.cityOptions.set([]);
    } else {
      this.radioValue.set('');
      this.selectValue.set('');
    }
    this.reset.emit();
  }
}
