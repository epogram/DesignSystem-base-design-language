import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BdlInput,
  toBuiMask,
  MaskConfigApi,
  type RegionMaskDto,
} from '@epogram/bdl/input';

@Component({
  selector: 'bdl-form-mask-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlInput],
  templateUrl: './bdl-form-mask-page.component.html',
  styleUrl: './bdl-form-mask-page.component.scss',
})
export class BdlFormMaskPageComponent {
  private readonly api = inject(MaskConfigApi);

  // Blocos de código como strings — evita o parser de template do Angular
  // tratar `{` como mensagem ICU. Renderizados via interpolação em <pre>.
  protected readonly codeImport = `import { cpfMask } from '.../components/input/mask-models';

protected readonly cpf = cpfMask();`;

  protected readonly codeTemplate = `<bdl-input
  [mask]="cpf"
  placeholder="000.000.000-00"
  (rawValueChange)="meuCpf.set($event)" />`;

  protected readonly codePattern = `<bdl-input [mask]="'00000-000'" />   <!-- CEP -->`;

  protected readonly codeCva = `<bdl-input [mask]="cpfMask()" formControlName="cpf" />
<!-- form.value.cpf === "12345678900" -->`;

  protected readonly codeDescriptorType = `type MaskDescriptor =
  | { kind: 'pattern'; pattern: string; uppercase?: boolean }
  | { kind: 'number'; prefix?; thousandSeparator?; decimalSeparator?; precision? }
  | { kind: 'phone'; countryIso?; format? }
  | { kind: 'date'; mode? }
  | { kind: 'time'; mode? };`;

  protected readonly codeApiFlow = `// 1. SERVIÇO — busca os descriptors no backend (aqui, mock com latência)
@Injectable({ providedIn: 'root' })
export class MaskConfigApi {
  getRegionMasks(region: string): Observable<RegionMaskDto> {
    return this.http.get<RegionMaskDto>(\`/regions/\${region}/masks\`);
  }
}

// 2. COMPONENTE — recebe o payload e traduz com toBuiMask
private readonly api = inject(MaskConfigApi);
protected readonly config = signal<RegionMaskDto | null>(null);
protected readonly postalMask = computed(() => toBuiMask(this.config()?.fields.postal.mask));

load(region: string) {
  this.api.getRegionMasks(region).subscribe((dto) => this.config.set(dto));
}

// 3. TEMPLATE — só consome
// <bdl-input [mask]="postalMask()" />`;

  // ── Exemplo ao vivo: da API (mock) até a tela ────────────────────────────
  protected readonly region = signal<'BR' | 'AR'>('BR');
  protected readonly loading = signal(true);
  protected readonly config = signal<RegionMaskDto | null>(null);

  // descriptor (do payload) → BdlMask. Null enquanto carrega → input sem máscara (fallback).
  protected readonly maskCurrency = computed(() => toBuiMask(this.config()?.fields.currency.mask));
  protected readonly maskDate = computed(() => toBuiMask(this.config()?.fields.date.mask));
  protected readonly maskPhone = computed(() => toBuiMask(this.config()?.fields.phone.mask));
  protected readonly maskPostal = computed(() => toBuiMask(this.config()?.fields.postal.mask));

  protected readonly payloadJson = computed(() =>
    JSON.stringify(this.config()?.fields ?? {}, null, 2),
  );

  protected readonly rawCurrency = signal('');
  protected readonly rawDate = signal('');
  protected readonly rawPhone = signal('');
  protected readonly rawPostal = signal('');

  constructor() {
    this.load('BR');
  }

  protected load(region: 'BR' | 'AR'): void {
    this.region.set(region);
    this.loading.set(true);
    this.config.set(null);
    this.api.getRegionMasks(region).subscribe((dto) => {
      this.config.set(dto);
      this.loading.set(false);
    });
  }
}
