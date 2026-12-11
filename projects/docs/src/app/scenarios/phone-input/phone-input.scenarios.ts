import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import {
  BdlPhoneInput,
  BdlPhoneInputLite,
  BdlStatefulPhoneInput,
  Country,
  CountriesMap,
} from '@epogram/bdl/phone-input';

const LITE_COUNTRIES: CountriesMap = {
  AF: { label: 'Afghanistan (‫افغانستان‬‎)', id: 'AF', dialCode: '+93' },
  AL: { label: 'Albania (Shqipëri)', id: 'AL', dialCode: '+355' },
  DZ: { label: 'Algeria (‫الجزائر‬‎)', id: 'DZ', dialCode: '+213' },
  AS: { label: 'American Samoa', id: 'AS', dialCode: '+1684' },
  AD: { label: 'Andorra', id: 'AD', dialCode: '+376' },
  AO: { label: 'Angola', id: 'AO', dialCode: '+244' },
  AI: { label: 'Anguilla', id: 'AI', dialCode: '+1264' },
};

const AF_COUNTRY: Country = { label: 'Afghanistan (‫افغانستان‬‎)', id: 'AF', dialCode: '+93' };

// phone-input.scenario.tsx — Uncontrolled + Controlled + Sizes + States.
@Component({
  selector: 'bdl-s-phone-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput, BdlPhoneInput],
  template: `
    <p>Uncontrolled (Stateful)</p>
    <bdl-stateful-phone-input />

    <p>Controlled (Stateless)</p>
    <bdl-phone-input />

    <p>Sizes</p>
    <bdl-stateful-phone-input size="mini" /><br />
    <bdl-stateful-phone-input size="compact" /><br />
    <bdl-stateful-phone-input /><br />
    <bdl-stateful-phone-input size="large" />

    <p>States</p>
    <bdl-stateful-phone-input positive /><br />
    <bdl-stateful-phone-input error /><br />
  `,
})
export class PhoneInputScenario {}

// phone-input-lite.scenario.tsx — StatefulPhoneInput + PhoneInputLite with custom countries.
@Component({
  selector: 'bdl-s-phone-input-lite',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput, BdlPhoneInputLite],
  template: `
    <bdl-stateful-phone-input />
    <br />
    <p>Phone input lite</p>
    <bdl-phone-input-lite [country]="af" [countries]="liteCountries" />
  `,
})
export class PhoneInputLiteScenario {
  protected readonly af = AF_COUNTRY;
  protected readonly liteCountries = LITE_COUNTRIES;
}

// phone-input-dropdown.scenario.tsx — StatefulPhoneInput (standard).
@Component({
  selector: 'bdl-s-phone-input-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput],
  template: `<bdl-stateful-phone-input />`,
})
export class PhoneInputDropdownScenario {}

// phone-input-rtl.scenario.tsx — RTL direction wrapper.
@Component({
  selector: 'bdl-s-phone-input-rtl',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput],
  template: `
    <div dir="rtl">
      <p>Uncontrolled (Stateful)</p>
      <bdl-stateful-phone-input dir="rtl" />

      <p>Sizes</p>
      <bdl-stateful-phone-input size="mini" dir="rtl" /><br />
      <bdl-stateful-phone-input size="compact" dir="rtl" /><br />
      <bdl-stateful-phone-input dir="rtl" /><br />
      <bdl-stateful-phone-input size="large" dir="rtl" />

      <p>States</p>
      <bdl-stateful-phone-input positive dir="rtl" /><br />
      <bdl-stateful-phone-input error dir="rtl" /><br />
    </div>
  `,
})
export class PhoneInputRtlScenario {}

// phone-input-overrides.scenario.tsx — approximate with colored wrappers.
@Component({
  selector: 'bdl-s-phone-input-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput],
  template: `
    <div style="--bdl-background-secondary:pink;--bdl-background-primary:pink">
      <bdl-stateful-phone-input />
    </div>
  `,
})
export class PhoneInputOverridesScenario {}

// country-select-dropdown.scenario.tsx — sizes + states (compact, default, large, positive, error).
@Component({
  selector: 'bdl-s-country-select-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput],
  template: `
    <bdl-stateful-phone-input size="compact" /><br />
    <bdl-stateful-phone-input /><br />
    <bdl-stateful-phone-input size="large" /><br />
    <bdl-stateful-phone-input positive /><br />
    <bdl-stateful-phone-input error />
  `,
})
export class CountrySelectDropdownScenario {}

// country-select-small-dropdown.scenario.tsx — maxDropdownHeight="100px".
@Component({
  selector: 'bdl-s-country-select-small-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput],
  template: `<bdl-stateful-phone-input maxDropdownHeight="100px" />`,
})
export class CountrySelectSmallDropdownScenario {}

// e164.scenario — máscara nacional por país (Maskito + libphonenumber-js);
// emite o número completo em E.164. Troque o país e digite para ver o valor limpo.
@Component({
  selector: 'bdl-s-phone-input-e164',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStatefulPhoneInput],
  template: `
    <p>Escolha o país, digite o número e veja o E.164:</p>
    <bdl-stateful-phone-input (e164Change)="e164.set($event)" />
    <div style="margin-top:12px;font:13px/1.4 monospace;color:#666">E.164: {{ e164() || '—' }}</div>
  `,
})
export class PhoneInputE164Scenario {
  protected readonly e164 = signal('');
}

// mask.scenario — a máscara do número NACIONAL entregue de fora (`mask`): é como a plataforma usa o
// componente com o `mask_pattern` da região (`regions.json`). O padrão descreve o número sem o código do
// país e sem prefixo de tronco; o E.164 é `<código do país><dígitos>`. Trocar de país com outro padrão
// troca a máscara.
@Component({
  selector: 'bdl-s-phone-input-mask',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlPhoneInputLite],
  template: `
    <p>Brasil — <code>mask="(00) 00000-0000"</code></p>
    <bdl-phone-input-lite
      [country]="brasil"
      [countries]="countries"
      mask="(00) 00000-0000"
      placeholder="(11) 91234-5678"
      (e164Change)="e164.set($event)"
    />
    <div style="margin-top:12px;font:13px/1.4 monospace;color:#666">E.164: {{ e164() || '—' }}</div>
  `,
})
export class PhoneInputMaskScenario {
  protected readonly brasil: Country = { label: 'Brasil', id: 'BR', dialCode: '+55' };
  protected readonly countries: CountriesMap = { BR: this.brasil };
  protected readonly e164 = signal('');
}
