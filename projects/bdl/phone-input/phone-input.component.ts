import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { CdkTrapFocus } from '@angular/cdk/a11y';
import { OverlayModule } from '@angular/cdk/overlay';
import { BdlInput, BdlInputBefore } from '@epogram/bdl/input';
import { type BdlMask, phoneMask } from '@epogram/bdl/input';
import { Country, CountriesMap, localizedCountries } from './countries';
import type { SelectSize } from '@epogram/bdl/select';
import type { CountryCode } from 'libphonenumber-js/core';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

const OFFSET = 127397;
function iso2Flag(iso: string): string {
  return Array.from(iso.toUpperCase()).map((c) => String.fromCodePoint(c.charCodeAt(0) + OFFSET)).join('');
}

const SIZE_WIDTH: Record<SelectSize, string> = {
  mini: '50px', compact: '60px', default: '70px', large: '80px',
};
const SIZE_FLAG: Record<SelectSize, string> = {
  mini: '1.2rem', compact: '1.4rem', default: '1.6rem', large: '1.8rem',
};

/**
 * BdlCountrySelect — dropdown compacto de países (flag + chevron) via CDK overlay.
 * Abre uma lista pesquisável com flag, nome do país e código discagem.
 */
@Component({
  selector: 'bdl-country-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [OverlayModule, CdkTrapFocus],
  styleUrl: './phone-input.component.scss',
  template: `
    <div
      class="bdl-cs__root"
      [class.bdl-cs--error]="error()"
      [class.bdl-cs--positive]="positive()"
      [class.bdl-cs--disabled]="disabled()"
      [style.width]="width()"
      cdkOverlayOrigin
      #origin="cdkOverlayOrigin"
    >
      <button
        class="bdl-cs__trigger"
        type="button"
        [disabled]="disabled()"
        [attr.aria-label]="ariaLabel() + ' ' + country().label"
        [attr.aria-expanded]="open()"
        aria-haspopup="listbox"
        (click)="toggleOpen()"
      >
        <span class="bdl-cs__flag" [style.font-size]="flagSize()">{{ flag() }}</span>
        <span class="bdl-cs__chevron" aria-hidden="true">▾</span>
      </button>
    </div>

    <ng-template
      cdkConnectedOverlay
      [cdkConnectedOverlayOrigin]="origin"
      [cdkConnectedOverlayOpen]="open()"
      [cdkConnectedOverlayPositions]="positions"
      [cdkConnectedOverlayHasBackdrop]="true"
      cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
      cdkConnectedOverlayPanelClass="bdl-root"
      (backdropClick)="open.set(false)"
      (overlayOutsideClick)="open.set(false)"
      (detach)="open.set(false)"
    >
      <!-- O foco entra na busca ao abrir, Tab percorre as opções, e Esc fecha e devolve o foco ao botão. -->
      <div class="bdl-cs__dropdown" cdkTrapFocus [cdkTrapFocusAutoCapture]="true" [style.max-height]="maxDropdownHeight()" [style.max-width]="maxDropdownWidth()">
        <div class="bdl-cs__search">
          <input
            class="bdl-cs__search-input"
            type="search"
            [attr.placeholder]="searchPlaceholder()"
            [attr.aria-label]="searchLabel()"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
          />
        </div>
        <!-- O listbox é a própria lista: as opções precisam ser filhas diretas dele, e a busca fica fora. -->
        <ul class="bdl-cs__list" role="listbox" [attr.aria-label]="ariaLabel() + ' ' + country().label">
          @for (c of filtered(); track c.id) {
            <li
              class="bdl-cs__item"
              [class.bdl-cs__item--selected]="c.id === country().id"
              role="option"
              tabindex="0"
              [attr.aria-selected]="c.id === country().id"
              (click)="selectCountry(c)"
              (keydown.enter)="selectCountry(c)"
              (keydown.space)="$event.preventDefault(); selectCountry(c)"
            >
              <span class="bdl-cs__item-flag" aria-hidden="true">{{ isoFlag(c.id) }}</span>
              <span class="bdl-cs__item-name">{{ c.label }}</span>
              <span class="bdl-cs__item-dialcode">{{ c.dialCode }}</span>
            </li>
          }
          @if (!filtered().length) {
            <li class="bdl-cs__empty" role="option" aria-selected="false">{{ noResultsText() }}</li>
          }
        </ul>
      </div>
    </ng-template>
  `,
})
export class BdlCountrySelect {
  readonly country = input<Country>({ label: 'United States', id: 'US', dialCode: '+1' });
  readonly countries = input<CountriesMap>(localizedCountries());
  readonly size = input<SelectSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly maxDropdownHeight = input('400px');
  readonly maxDropdownWidth = input('400px');
  /** Os textos do seletor — em inglês por padrão, e quem hospeda o componente os traduz. */
  readonly ariaLabel = input('Select country, currently');
  readonly searchLabel = input('Search countries');
  readonly searchPlaceholder = input('Search countries...');
  readonly noResultsText = input('No results');
  readonly countryChange = output<Country>();

  protected readonly open = signal(false);
  protected readonly query = signal('');

  protected readonly flag = computed(() => iso2Flag(this.country().id));
  protected readonly width = computed(() => SIZE_WIDTH[this.size()]);
  protected readonly flagSize = computed(() => SIZE_FLAG[this.size()]);

  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    const all = Object.values(this.countries()) as Country[];
    return q ? all.filter((c) => c.label.toLowerCase().includes(q) || c.dialCode.includes(q)) : all;
  });

  protected readonly positions = [
    { originX: 'start' as const, originY: 'bottom' as const, overlayX: 'start' as const, overlayY: 'top' as const, offsetY: 4 },
    { originX: 'start' as const, originY: 'top' as const, overlayX: 'start' as const, overlayY: 'bottom' as const, offsetY: -4 },
  ];

  protected isoFlag(iso: string): string { return iso2Flag(iso); }

  protected toggleOpen(): void { if (!this.disabled()) this.open.update((o) => !o); }

  protected selectCountry(c: Country): void {
    this.countryChange.emit(c);
    this.open.set(false);
    this.query.set('');
  }
}

/**
 * BdlPhoneInputLite — clone de `PhoneInputLite`. Aceita `countries` dict arbitrário.
 * Estrutura: `[BdlCountrySelect] [BdlInput com dialCode no Before]`.
 */
@Component({
  selector: 'bdl-phone-input-lite',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCountrySelect, BdlInput, BdlInputBefore],
  styleUrl: './phone-input.component.scss',
  template: `
    <div class="bdl-phone__root" data-baseweb="phone-input" [attr.dir]="dir()">
      <bdl-country-select
        [country]="country()"
        [countries]="countries()"
        [size]="size()"
        [disabled]="disabled()"
        [error]="error()"
        [positive]="positive()"
        [maxDropdownHeight]="maxDropdownHeight()"
        [ariaLabel]="countryAriaLabel()"
        [searchLabel]="searchLabel()"
        [searchPlaceholder]="searchPlaceholder()"
        [noResultsText]="noResultsText()"
        (countryChange)="onCountryChange($event)"
      />
      <bdl-input
        class="bdl-phone__input"
        type="tel"
        inputMode="tel"
        [value]="text()"
        [mask]="phoneMaskModel()"
        [size]="size()"
        [disabled]="disabled()"
        [error]="error()"
        [positive]="positive()"
        [placeholder]="placeholder()"
        [clearable]="clearable()"
        [ariaLabel]="ariaLabel()"
        (valueChange)="textChange.emit($event)"
        (rawValueChange)="onRawNational($event)"
      >
        <span bdlInputBefore class="bdl-phone__dialcode">{{ country().dialCode }}</span>
      </bdl-input>
    </div>
  `,
})
export class BdlPhoneInputLite {
  readonly country = input<Country>({ label: 'United States', id: 'US', dialCode: '+1' });
  readonly countries = input<CountriesMap>(localizedCountries());
  readonly text = input('');
  readonly size = input<SelectSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly clearable = input(false, { transform: booleanAttribute });
  readonly placeholder = input('');
  readonly ariaLabel = input('Please enter a phone number without the country dial code.');
  readonly maxDropdownHeight = input('400px');
  readonly dir = input('');
  /**
   * Máscara do número NACIONAL (o dialCode é exibido à parte). Sem valor, é deduzida do país pela
   * libphonenumber. `null` deixa o campo sem máscara. Um texto é um padrão (`(00) 00000-0000`: `0` é
   * dígito, o resto é literal) — é assim que a plataforma entrega a máscara da região
   * (`regions.json → mask_pattern`), que descreve o número nacional sem prefixo de tronco.
   */
  readonly mask = input<BdlMask | string | null | undefined>(undefined);
  /** Os textos do seletor de país — em inglês por padrão, e quem hospeda o componente os traduz. */
  readonly countryAriaLabel = input('Select country, currently');
  readonly searchLabel = input('Search countries');
  readonly searchPlaceholder = input('Search countries...');
  readonly noResultsText = input('No results');

  readonly countryChange = output<Country>();
  readonly textChange = output<string>();
  /** Número completo em E.164 (código do país + dígitos nacionais), ex.: `+5511999998888`. */
  readonly e164Change = output<string>();

  protected readonly phoneMaskModel = computed<BdlMask | string | null>(() => {
    const given = this.mask();
    if (given !== undefined) return given;
    try {
      return phoneMask(this.country().id as CountryCode, { format: 'NATIONAL' });
    } catch {
      return null;
    }
  });

  protected onCountryChange(c: Country): void { this.countryChange.emit(c); }

  protected onRawNational(nationalDigits: string): void {
    this.e164Change.emit(this.e164Of(nationalDigits));
  }

  /**
   * O E.164 do que foi digitado. Com a máscara entregue (`mask`), vale a regra dela — o número nacional
   * não traz prefixo de tronco — e o resultado é `<código do país><dígitos>`. Com a máscara deduzida pela
   * libphonenumber o número nacional PODE trazer o prefixo (`07400 123456` no Reino Unido, `06 12 34 56
   * 78` na França), e só a própria biblioteca sabe tirá-lo.
   */
  private e164Of(national: string): string {
    // Sem máscara o campo devolve o texto como foi digitado: só os dígitos entram no número.
    const nationalDigits = national.replace(/\D/g, '');
    if (!nationalDigits) return '';
    if (this.mask() !== undefined) return `+${this.country().dialCode.replace(/\D/g, '')}${nationalDigits}`;
    return parsePhoneNumberFromString(nationalDigits, this.country().id as CountryCode)?.number ?? '';
  }
}

/**
 * BdlPhoneInput — clone de `PhoneInput`. Usa `BdlPhoneInputLite` com COUNTRIES completo.
 */
@Component({
  selector: 'bdl-phone-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPhoneInputLite],
  template: `
    <bdl-phone-input-lite
      [country]="country()"
      [text]="text()"
      [size]="size()"
      [disabled]="disabled()"
      [error]="error()"
      [positive]="positive()"
      [clearable]="clearable()"
      [placeholder]="placeholder()"
      [ariaLabel]="ariaLabel()"
      [maxDropdownHeight]="maxDropdownHeight()"
      [dir]="dir()"
      (countryChange)="countryChange.emit($event)"
      (textChange)="textChange.emit($event)"
      (e164Change)="e164Change.emit($event)"
    />
  `,
})
export class BdlPhoneInput {
  readonly country = input<Country>({ label: 'United States', id: 'US', dialCode: '+1' });
  readonly text = input('');
  readonly size = input<SelectSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly clearable = input(false, { transform: booleanAttribute });
  readonly placeholder = input('');
  readonly ariaLabel = input('Please enter a phone number without the country dial code.');
  readonly maxDropdownHeight = input('400px');
  readonly dir = input('');

  readonly countryChange = output<Country>();
  readonly textChange = output<string>();
  /** Número completo em E.164 (ex.: `+5511999998888`). */
  readonly e164Change = output<string>();
}

/**
 * BdlStatefulPhoneInput — gerencia estado internamente (country + text).
 */
@Component({
  selector: 'bdl-stateful-phone-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPhoneInput],
  template: `
    <bdl-phone-input
      [country]="country()"
      [text]="text()"
      [size]="size()"
      [disabled]="disabled()"
      [error]="error()"
      [positive]="positive()"
      [clearable]="clearable()"
      [placeholder]="placeholder()"
      [ariaLabel]="ariaLabel()"
      [maxDropdownHeight]="maxDropdownHeight()"
      [dir]="dir()"
      (countryChange)="onCountryChange($event)"
      (textChange)="text.set($event)"
      (e164Change)="e164Change.emit($event)"
    />
  `,
})
export class BdlStatefulPhoneInput {
  readonly size = input<SelectSize>('default');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly error = input(false, { transform: booleanAttribute });
  readonly positive = input(false, { transform: booleanAttribute });
  readonly clearable = input(false, { transform: booleanAttribute });
  readonly placeholder = input('');
  readonly ariaLabel = input('Please enter a phone number without the country dial code.');
  readonly maxDropdownHeight = input('400px');
  readonly dir = input('');

  readonly onCountryChangeEmit = output<Country>({ alias: 'onCountryChange' });
  readonly onTextChangeEmit = output<string>({ alias: 'onTextChange' });
  /** Número completo em E.164 (ex.: `+5511999998888`). */
  readonly e164Change = output<string>();

  protected readonly country = signal<Country>({ label: 'United States', id: 'US', dialCode: '+1' });
  protected readonly text = signal('');

  protected onCountryChange(c: Country): void {
    this.country.set(c);
    this.onCountryChangeEmit.emit(c);
  }
}
