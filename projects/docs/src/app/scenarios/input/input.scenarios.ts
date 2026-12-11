import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Select } from '@epogram/bdl/select';
import { Button } from '@epogram/bdl/button';
import { BdlSearch } from '@epogram/bdl/icon';
import {
  BdlInput,
  BdlInputAfter,
  BdlInputBefore,
  BdlInputEnd,
  BdlInputStart,
  cnpjMask,
  cpfMask,
  dateMask,
  patternMask,
  phoneMask,
  priceMask,
  timeMask,
  type MaskDescriptor,
  toBuiMask,
  MaskConfigApi,
  type RegionMaskDto,
} from '@epogram/bdl/input';

const COLOR_OPTS = [
  { id: 'AliceBlue', label: 'AliceBlue' }, { id: 'AntiqueWhite', label: 'AntiqueWhite' }, { id: 'Aqua', label: 'Aqua' },
];

/** Scenarios portadas de `src/input/__tests__/*.scenario.tsx`. */
const BEFORE = 'display:flex;align-items:center;padding-left:12px';

// input.scenario.tsx — compact, value "uber", start "@", end ".com".
@Component({
  selector: 'bdl-s-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, BdlInputStart, BdlInputEnd],
  template: `<bdl-input size="compact" value="uber" ariaLabel="stateful input example" [autoFocus]="true">
    <span bdlInputStart>&#64;</span><span bdlInputEnd>.com</span>
  </bdl-input>`,
})
export class InputScenario {}

// input-sizes.scenario.tsx — mini/compact/default/large, endEnhancer ".com".
@Component({
  selector: 'bdl-s-input-sizes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, BdlInputEnd],
  template: `
    <bdl-input size="mini" value="Mini"><span bdlInputEnd>.com</span></bdl-input><br />
    <bdl-input size="compact" value="Compact"><span bdlInputEnd>.com</span></bdl-input><br />
    <bdl-input value="Default"><span bdlInputEnd>.com</span></bdl-input><br />
    <bdl-input size="large" value="Large"><span bdlInputEnd>.com</span></bdl-input>
  `,
})
export class InputSizesScenario {}

// input-states.scenario.tsx — Default/Active/Positive/Error/Disabled/ReadOnly (Search before + "00").
@Component({
  selector: 'bdl-s-input-states',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, BdlInputBefore, BdlInputEnd, BdlSearch],
  template: `
    <bdl-input value="Default"><span bdlInputBefore style="${BEFORE}"><bdl-search size="18px" /></span><span bdlInputEnd>00</span></bdl-input><br />
    <bdl-input value="Active" [autoFocus]="true"><span bdlInputBefore style="${BEFORE}"><bdl-search size="18px" /></span><span bdlInputEnd>00</span></bdl-input><br />
    <bdl-input value="Positive" [positive]="true"><span bdlInputBefore style="${BEFORE}"><bdl-search size="18px" /></span><span bdlInputEnd>00</span></bdl-input><br />
    <bdl-input value="Error" [error]="true"><span bdlInputBefore style="${BEFORE}"><bdl-search size="18px" /></span><span bdlInputEnd>00</span></bdl-input><br />
    <bdl-input value="Disabled" [disabled]="true"><span bdlInputBefore style="${BEFORE}"><bdl-search size="18px" /></span><span bdlInputEnd>00</span></bdl-input><br />
    <bdl-input value="Read Only" [readOnly]="true"><span bdlInputBefore style="${BEFORE}"><bdl-search size="18px" /></span><span bdlInputEnd>00</span></bdl-input>
  `,
})
export class InputStatesScenario {}

// input-before-after.scenario.tsx — Before com Search + placeholder.
@Component({
  selector: 'bdl-s-input-before-after',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, BdlInputBefore, BdlInputAfter, BdlSearch],
  template: `
    <bdl-input placeholder="Input with a Before component">
      <span bdlInputBefore style="${BEFORE}"><bdl-search size="16px" /></span>
    </bdl-input>
    <br />
    <bdl-input placeholder="Input with an After component">
      <span bdlInputAfter style="display:flex;align-items:center;padding-right:12px"><bdl-search size="16px" /></span>
    </bdl-input>
  `,
})
export class InputBeforeAfterScenario {}

// input-clearable.scenario.tsx — clearable com valor (ícone ✕).
@Component({
  selector: 'bdl-s-input-clearable',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [clearable]="true" value="Some" size="compact" />
    <br />
    <bdl-input [clearable]="true" value="Thing" />
  `,
})
export class InputClearableScenario {}

// input-password.scenario.tsx — type=password com toggle Hide/Show.
@Component({
  selector: 'bdl-s-input-password',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input size="mini" type="password" value="1234" />
    <br />
    <bdl-input size="compact" type="password" value="1234" />
    <br />
    <bdl-input type="password" value="1234" />
  `,
})
export class InputPasswordScenario {}

// input-mask.scenario.tsx — máscara de data via patternMask (value 20000101 → 2000/01/01).
@Component({
  selector: 'bdl-s-input-mask',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `<bdl-input [mask]="dateMask" value="20000101" [autoFocus]="true" ariaLabel="date" />`,
})
export class InputMaskScenario {
  protected readonly dateMask = patternMask('0000/00/00');
}

// input-number.scenario.tsx — type=number, value 10, min 0, max 100.
@Component({
  selector: 'bdl-s-input-number',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `<bdl-input type="number" value="10" [min]="0" [max]="100" ariaLabel="number" />`,
})
export class InputNumberScenario {}

// input-disabled-matches-select.scenario.tsx — Select disabled + Input disabled (mesmo estilo).
@Component({
  selector: 'bdl-s-input-disabled-matches-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, Select, FormsModule],
  template: `
    <div>
      <bdl-select [options]="opts" [ngModel]="'AliceBlue'" [disabled]="true" placeholder="Select a color" />
      <bdl-input value="Hello" placeholder="Controlled Input" [disabled]="true" ariaLabel="controlled" />
    </div>
  `,
})
export class InputDisabledMatchesSelectScenario {
  protected readonly opts = COLOR_OPTS;
}

// input-selector.scenario.tsx — input adjoined a um select (start/end). FormControl (🚫)
// aproximado por label/caption inline.
@Component({
  selector: 'bdl-s-input-selector',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, Select],
  template: `
    <div style="padding:24px;width:500px">
      <div style="margin-bottom:16px">
        <div style="font:var(--bdl-font-LabelSmall);margin-bottom:8px">input with start select</div>
        <div style="display:flex">
          <div style="width:200px;padding-right:8px"><bdl-select [options]="opts" placeholder="Select" /></div>
          <bdl-input placeholder="" ariaLabel="start input" style="flex:1" />
        </div>
        <div style="font:var(--bdl-font-ParagraphSmall);color:var(--bdl-content-tertiary);margin-top:8px">caption</div>
      </div>
      <div>
        <div style="font:var(--bdl-font-LabelSmall);margin-bottom:8px">input with end select</div>
        <div style="display:flex">
          <bdl-input placeholder="" ariaLabel="end input" style="flex:1" />
          <div style="width:200px;padding-left:8px"><bdl-select [options]="opts" placeholder="Select" /></div>
        </div>
        <div style="font:var(--bdl-font-ParagraphSmall);color:var(--bdl-content-tertiary);margin-top:8px">caption</div>
      </div>
    </div>
  `,
})
export class InputSelectorScenario {
  protected readonly opts = COLOR_OPTS;
}

// input-with-button.scenario.tsx — input + Button (compact/default).
@Component({
  selector: 'bdl-s-input-with-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput, Button],
  template: `
    <div style="display:flex;margin-bottom:8px">
      <bdl-input value="Move the world" size="compact" style="margin-right:8px;width:100%" />
      <bdl-button size="compact">Move</bdl-button>
    </div>
    <div style="display:flex;margin-bottom:8px">
      <bdl-input value="Move the world" style="margin-right:8px;width:100%" />
      <bdl-button>Move</bdl-button>
    </div>
  `,
})
export class InputWithButtonScenario {}

// input-clearable-icon-overrides.scenario.tsx — clearable input (icon override approximation)
@Component({
  selector: 'bdl-s-input-clearable-icon-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `<bdl-input [value]="val()" (valueChange)="val.set($event)" clearable ariaLabel="Search" />`,
})
export class InputClearableIconOverridesScenario {
  protected readonly val = signal('Some');
}

// input-clearable-noescape.scenario.tsx — clearable but Escape does NOT clear.
@Component({
  selector: 'bdl-s-input-clearable-noescape',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `<bdl-input [value]="val()" (valueChange)="val.set($event)" clearable [clearOnEscape]="false" ariaLabel="Search" />`,
})
export class InputClearableNoescapeScenario {
  protected readonly val = signal('Thing');
}

// input-form-control-states.scenario.tsx — positive/error states with labels (FormControl approximation).
@Component({
  selector: 'bdl-s-input-form-control-states',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <div style="margin-bottom:16px">
      <label style="display:block;font:var(--bdl-font-LabelSmall);margin-bottom:4px">Positive</label>
      <bdl-input positive ariaLabel="Positive input" />
      <span style="display:block;font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-colors-positive400);margin-top:4px">Success!</span>
      <span style="display:block;font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-content-secondary);margin-top:2px">caption</span>
    </div>
    <br />
    <div>
      <label style="display:block;font:var(--bdl-font-LabelSmall);margin-bottom:4px">Error</label>
      <bdl-input error ariaLabel="Error input" />
      <span style="display:block;font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-colors-negative400);margin-top:4px">Error!</span>
      <span style="display:block;font:var(--bdl-font-ParagraphXSmall);color:var(--bdl-content-secondary);margin-top:2px">caption</span>
    </div>
  `,
})
export class InputFormControlStatesScenario {}

// input-password-icon-overrides.scenario.tsx — password input (icon override approximation).
@Component({
  selector: 'bdl-s-input-password-icon-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input type="password" value="hunter2" clearable ariaLabel="Password" />
    <br />
    <bdl-input type="password" size="compact" ariaLabel="Password compact" />
  `,
})
export class InputPasswordIconOverridesScenario {}

// ──────────────────────────────────────────────────────────────────────────
// POC máscara dinâmica (Maskito) — o bdl-input é o "motor"; o modelo vem de fora.
// Cada cena mostra o valor limpo (rawValueChange) para avaliar o comportamento.
// ──────────────────────────────────────────────────────────────────────────
const RAW = 'margin-top:8px;font:12px/1.4 monospace;color:#666';

// CPF — 000.000.000-00. Valor limpo: só dígitos.
@Component({
  selector: 'bdl-s-input-mask-cpf',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [mask]="cpf" placeholder="000.000.000-00" ariaLabel="CPF" (rawValueChange)="raw.set($event)" />
    <div [style]="rawStyle">limpo: {{ raw() || '—' }}</div>
  `,
})
export class InputMaskCpfScenario {
  protected readonly rawStyle = RAW;
  protected readonly cpf = cpfMask();
  protected readonly raw = signal('');
}

// Preço — R$ 1.234,56. Valor limpo: número normalizado (1234.56).
@Component({
  selector: 'bdl-s-input-mask-price',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [mask]="price" placeholder="R$ 0,00" ariaLabel="Preço" (rawValueChange)="raw.set($event)" />
    <div [style]="rawStyle">limpo: {{ raw() || '—' }}</div>
  `,
})
export class InputMaskPriceScenario {
  protected readonly rawStyle = RAW;
  protected readonly price = priceMask();
  protected readonly raw = signal('');
}

// CNPJ — 00.000.000/0000-00. Valor limpo: só dígitos.
@Component({
  selector: 'bdl-s-input-mask-cnpj',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [mask]="cnpj" placeholder="00.000.000/0000-00" ariaLabel="CNPJ" (rawValueChange)="raw.set($event)" />
    <div [style]="rawStyle">limpo: {{ raw() || '—' }}</div>
  `,
})
export class InputMaskCnpjScenario {
  protected readonly rawStyle = RAW;
  protected readonly cnpj = cnpjMask();
  protected readonly raw = signal('');
}

// Data — dd/mm/yyyy (Maskito kit, valida dia/mês). Valor limpo: texto formatado.
@Component({
  selector: 'bdl-s-input-mask-date',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [mask]="date" placeholder="dd/mm/aaaa" ariaLabel="Data" (rawValueChange)="raw.set($event)" />
    <div [style]="rawStyle">limpo: {{ raw() || '—' }}</div>
  `,
})
export class InputMaskDateScenario {
  protected readonly rawStyle = RAW;
  protected readonly date = dateMask();
  protected readonly raw = signal('');
}

// Hora — HH:MM (Maskito kit, valida horas/minutos). Valor limpo: texto formatado.
@Component({
  selector: 'bdl-s-input-mask-time',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [mask]="time" placeholder="HH:MM" ariaLabel="Hora" (rawValueChange)="raw.set($event)" />
    <div [style]="rawStyle">limpo: {{ raw() || '—' }}</div>
  `,
})
export class InputMaskTimeScenario {
  protected readonly rawStyle = RAW;
  protected readonly time = timeMask();
  protected readonly raw = signal('');
}

// Telefone internacional (libphonenumber-js). Default BR; valor limpo em E.164.
@Component({
  selector: 'bdl-s-input-mask-phone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <bdl-input [mask]="phoneBr" value="+5511999998888" ariaLabel="Telefone (BR)" (rawValueChange)="rawBr.set($event)" />
    <div [style]="rawStyle">BR · limpo: {{ rawBr() || '—' }}</div>
    <br />
    <bdl-input [mask]="phoneAny" placeholder="+1 555 ..." ariaLabel="Telefone (internacional)" (rawValueChange)="rawAny.set($event)" />
    <div [style]="rawStyle">Auto · limpo: {{ rawAny() || '—' }}</div>
  `,
})
export class InputMaskPhoneScenario {
  protected readonly rawStyle = RAW;
  protected readonly phoneBr = phoneMask('BR');
  protected readonly phoneAny = phoneMask();
  protected readonly rawBr = signal('');
  protected readonly rawAny = signal('');
}

// ──────────────────────────────────────────────────────────────────────────
// Máscara vinda de "config" por região (descriptor serializável → toBuiMask).
// Troque BR/AR e veja moeda, data, telefone e código postal mudarem só com dados.
// ──────────────────────────────────────────────────────────────────────────
interface FieldCfg {
  label: string;
  placeholder: string;
  mask: MaskDescriptor;
}
type RegionCfg = Record<'postal' | 'currency' | 'date' | 'phone', FieldCfg>;

const REGIONS: Record<'BR' | 'AR', RegionCfg> = {
  BR: {
    postal: { label: 'CEP', placeholder: '00000-000', mask: { kind: 'pattern', pattern: '00000-000' } },
    currency: { label: 'Preço', placeholder: 'R$ 0,00', mask: { kind: 'number', prefix: 'R$ ', thousandSeparator: '.', decimalSeparator: ',', precision: 2 } },
    date: { label: 'Data', placeholder: 'dd/mm/aaaa', mask: { kind: 'date', mode: 'dd/mm/yyyy' } },
    phone: { label: 'Telefone', placeholder: '+55 ...', mask: { kind: 'phone', countryIso: 'BR' } },
  },
  AR: {
    postal: { label: 'Código Postal', placeholder: 'C1010AAZ', mask: { kind: 'pattern', pattern: 'A0000AAA', uppercase: true } },
    currency: { label: 'Precio', placeholder: '$ 0,00', mask: { kind: 'number', prefix: '$ ', thousandSeparator: '.', decimalSeparator: ',', precision: 2 } },
    date: { label: 'Fecha', placeholder: 'dd/mm/aaaa', mask: { kind: 'date', mode: 'dd/mm/yyyy' } },
    phone: { label: 'Teléfono', placeholder: '+54 ...', mask: { kind: 'phone', countryIso: 'AR' } },
  },
};

const REGION_BTN = 'margin-right:8px;padding:4px 10px;cursor:pointer';

@Component({
  selector: 'bdl-s-input-mask-descriptor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <p>
      Região (simula a config vinda do backend):
      <button type="button" [style]="btn" (click)="region.set('BR')">🇧🇷 BR</button>
      <button type="button" [style]="btn" (click)="region.set('AR')">🇦🇷 AR</button>
      <strong>{{ region() }}</strong>
    </p>

    <p>{{ cfg().currency.label }} (moeda)</p>
    <bdl-input [mask]="currencyMask()" [placeholder]="cfg().currency.placeholder" [ariaLabel]="cfg().currency.label" (rawValueChange)="rawCurrency.set($event)" />
    <div [style]="rawStyle">limpo: {{ rawCurrency() || '—' }}</div>

    <p>{{ cfg().date.label }} (data)</p>
    <bdl-input [mask]="dateMaskR()" [placeholder]="cfg().date.placeholder" [ariaLabel]="cfg().date.label" (rawValueChange)="rawDate.set($event)" />
    <div [style]="rawStyle">limpo: {{ rawDate() || '—' }}</div>

    <p>{{ cfg().phone.label }} (telefone)</p>
    <bdl-input [mask]="phoneMaskR()" [placeholder]="cfg().phone.placeholder" [ariaLabel]="cfg().phone.label" (rawValueChange)="rawPhone.set($event)" />
    <div [style]="rawStyle">limpo (E.164): {{ rawPhone() || '—' }}</div>

    <p>{{ cfg().postal.label }} (código postal)</p>
    <bdl-input [mask]="postalMask()" [placeholder]="cfg().postal.placeholder" [ariaLabel]="cfg().postal.label" (rawValueChange)="rawPostal.set($event)" />
    <div [style]="rawStyle">limpo: {{ rawPostal() || '—' }}</div>
  `,
})
export class InputMaskDescriptorScenario {
  protected readonly rawStyle = RAW;
  protected readonly btn = REGION_BTN;
  protected readonly region = signal<'BR' | 'AR'>('BR');
  protected readonly cfg = computed(() => REGIONS[this.region()]);

  protected readonly currencyMask = computed(() => toBuiMask(this.cfg().currency.mask));
  protected readonly dateMaskR = computed(() => toBuiMask(this.cfg().date.mask));
  protected readonly phoneMaskR = computed(() => toBuiMask(this.cfg().phone.mask));
  protected readonly postalMask = computed(() => toBuiMask(this.cfg().postal.mask));

  protected readonly rawCurrency = signal('');
  protected readonly rawDate = signal('');
  protected readonly rawPhone = signal('');
  protected readonly rawPostal = signal('');
}

// ──────────────────────────────────────────────────────────────────────────
// Fluxo completo: API (mock) → MaskDescriptor (JSON) → toBuiMask → bdl-input.
// Mostra a latência (loading), o payload recebido e os inputs já mascarados.
// ──────────────────────────────────────────────────────────────────────────
const PRE = 'background:#f5f5f5;padding:8px;border-radius:4px;font:11px/1.4 monospace;white-space:pre-wrap;max-width:520px';

@Component({
  selector: 'bdl-s-input-mask-api',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlInput],
  template: `
    <p>
      Região (faz GET na API mock):
      <button type="button" [style]="btn" (click)="select('BR')">🇧🇷 BR</button>
      <button type="button" [style]="btn" (click)="select('AR')">🇦🇷 AR</button>
    </p>

    @if (loading()) {
      <p>⏳ Carregando config da API…</p>
    } @else if (config(); as c) {
      <p><strong>1.</strong> Payload recebido da API ({{ c.region }}):</p>
      <pre [style]="preStyle">{{ payload() }}</pre>

      <p><strong>2.</strong> Inputs já mascarados (descriptor → toBuiMask → bdl-input):</p>

      <p>{{ c.fields.currency.label }}</p>
      <bdl-input [mask]="currencyMask()" [placeholder]="c.fields.currency.placeholder" [ariaLabel]="c.fields.currency.label" (rawValueChange)="rawCurrency.set($event)" />
      <div [style]="rawStyle">limpo: {{ rawCurrency() || '—' }}</div>

      <p>{{ c.fields.date.label }}</p>
      <bdl-input [mask]="dateMaskR()" [placeholder]="c.fields.date.placeholder" [ariaLabel]="c.fields.date.label" (rawValueChange)="rawDate.set($event)" />
      <div [style]="rawStyle">limpo: {{ rawDate() || '—' }}</div>

      <p>{{ c.fields.phone.label }}</p>
      <bdl-input [mask]="phoneMaskR()" [placeholder]="c.fields.phone.placeholder" [ariaLabel]="c.fields.phone.label" (rawValueChange)="rawPhone.set($event)" />
      <div [style]="rawStyle">limpo (E.164): {{ rawPhone() || '—' }}</div>

      <p>{{ c.fields.postal.label }}</p>
      <bdl-input [mask]="postalMask()" [placeholder]="c.fields.postal.placeholder" [ariaLabel]="c.fields.postal.label" (rawValueChange)="rawPostal.set($event)" />
      <div [style]="rawStyle">limpo: {{ rawPostal() || '—' }}</div>
    }
  `,
})
export class InputMaskApiScenario {
  private readonly api = inject(MaskConfigApi);

  protected readonly rawStyle = RAW;
  protected readonly btn = REGION_BTN;
  protected readonly preStyle = PRE;

  protected readonly loading = signal(true);
  protected readonly config = signal<RegionMaskDto | null>(null);
  protected readonly payload = computed(() => JSON.stringify(this.config()?.fields ?? {}, null, 2));

  // descriptor (do payload) → BdlMask. Null enquanto carrega → input sem máscara (fallback).
  protected readonly currencyMask = computed(() => toBuiMask(this.config()?.fields.currency.mask));
  protected readonly dateMaskR = computed(() => toBuiMask(this.config()?.fields.date.mask));
  protected readonly phoneMaskR = computed(() => toBuiMask(this.config()?.fields.phone.mask));
  protected readonly postalMask = computed(() => toBuiMask(this.config()?.fields.postal.mask));

  protected readonly rawCurrency = signal('');
  protected readonly rawDate = signal('');
  protected readonly rawPhone = signal('');
  protected readonly rawPostal = signal('');

  constructor() {
    this.select('BR');
  }

  protected select(region: 'BR' | 'AR'): void {
    this.loading.set(true);
    this.config.set(null);
    this.api.getRegionMasks(region).subscribe((dto) => {
      this.config.set(dto);
      this.loading.set(false);
    });
  }
}
