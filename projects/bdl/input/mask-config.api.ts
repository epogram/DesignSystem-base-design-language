import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import type { MaskDescriptor } from './mask-descriptor';

/**
 * Config de um campo como vem da API (DTO serializável). O `mask` é um
 * {@link MaskDescriptor} — JSON puro, sem funções.
 */
export interface FieldMaskDto {
  label: string;
  placeholder: string;
  mask: MaskDescriptor;
}

/** Resposta da API: as máscaras de uma região/país. */
export interface RegionMaskDto {
  region: string;
  fields: Record<'currency' | 'date' | 'phone' | 'postal', FieldMaskDto>;
}

/**
 * "Banco de dados" do backend. Repare que adicionar um país aqui (no backend)
 * NÃO exige código novo no frontend — é só dado.
 */
const FAKE_DB: Record<string, RegionMaskDto> = {
  BR: {
    region: 'BR',
    fields: {
      currency: { label: 'Preço', placeholder: 'R$ 0,00', mask: { kind: 'number', prefix: 'R$ ', thousandSeparator: '.', decimalSeparator: ',', precision: 2 } },
      date: { label: 'Data', placeholder: 'dd/mm/aaaa', mask: { kind: 'date', mode: 'dd/mm/yyyy' } },
      phone: { label: 'Telefone', placeholder: '+55 ...', mask: { kind: 'phone', countryIso: 'BR' } },
      postal: { label: 'CEP', placeholder: '00000-000', mask: { kind: 'pattern', pattern: '00000-000' } },
    },
  },
  AR: {
    region: 'AR',
    fields: {
      currency: { label: 'Precio', placeholder: '$ 0,00', mask: { kind: 'number', prefix: '$ ', thousandSeparator: '.', decimalSeparator: ',', precision: 2 } },
      date: { label: 'Fecha', placeholder: 'dd/mm/aaaa', mask: { kind: 'date', mode: 'dd/mm/yyyy' } },
      phone: { label: 'Teléfono', placeholder: '+54 ...', mask: { kind: 'phone', countryIso: 'AR' } },
      postal: { label: 'Código Postal', placeholder: 'C1010AAZ', mask: { kind: 'pattern', pattern: 'A0000AAA', uppercase: true } },
    },
  },
};

/**
 * Simula a API que entrega as máscaras por região. Em produção, troque o corpo
 * por um `httpResource`/`HttpClient` real — o contrato ({@link RegionMaskDto})
 * e o resto do fluxo continuam idênticos.
 */
@Injectable({ providedIn: 'root' })
export class MaskConfigApi {
  /** GET /regions/:region/masks (mock com ~600ms de latência). */
  getRegionMasks(region: string): Observable<RegionMaskDto> {
    return of(FAKE_DB[region] ?? FAKE_DB['BR']).pipe(delay(600));
  }
}
