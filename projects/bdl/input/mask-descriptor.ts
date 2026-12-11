import type { MaskitoDateMode, MaskitoTimeMode } from '@maskito/kit';
import type { CountryCode } from 'libphonenumber-js/core';
import {
  type BdlMask,
  dateMask,
  numberMask,
  patternMask,
  phoneMask,
  timeMask,
} from './mask-models';

/**
 * Descritor de máscara **serializável** (JSON puro, sem funções) — pensado para
 * vir do backend por região/país. O frontend traduz com {@link toBuiMask}.
 *
 * Regra prática:
 * - adicionar uma **variação** (outra moeda, país, formato postal/data) = só backend;
 * - adicionar um **comportamento inédito** = novo `kind` + um `case` em `toBuiMask`.
 */
export type MaskDescriptor =
  | PatternMaskDescriptor
  | NumberMaskDescriptor
  | PhoneMaskDescriptor
  | DateMaskDescriptor
  | TimeMaskDescriptor;

/** Formato fixo por template. Ex.: CEP `00000-000`, CPA `A0000AAA` (uppercase). */
export interface PatternMaskDescriptor {
  kind: 'pattern';
  /** `0`/`9`=dígito · `A`/`a`=letra · `*`=alfanumérico · demais=literais. */
  pattern: string;
  uppercase?: boolean;
}

/** Número/moeda. Ex.: BRL `{ prefix:'R$ ', thousandSeparator:'.', decimalSeparator:',' }`. */
export interface NumberMaskDescriptor {
  kind: 'number';
  prefix?: string;
  thousandSeparator?: string;
  decimalSeparator?: string;
  precision?: number;
}

/** Telefone (libphonenumber-js). `countryIso` = ISO 3166-1 alpha-2 (`'BR'`, `'AR'`). */
export interface PhoneMaskDescriptor {
  kind: 'phone';
  countryIso?: string;
  format?: 'INTERNATIONAL' | 'NATIONAL';
}

/** Data. `mode` no formato do Maskito kit (`'dd/mm/yyyy'`, `'mm/dd/yyyy'`, …). */
export interface DateMaskDescriptor {
  kind: 'date';
  mode?: string;
}

/** Hora. `mode` no formato do Maskito kit (`'HH:MM'`, `'HH:MM:SS'`, …). */
export interface TimeMaskDescriptor {
  kind: 'time';
  mode?: string;
}

/**
 * Traduz um descritor (wire) para um {@link BdlMask} (runtime) consumível pelo
 * `bdl-input`. Degrada para `null` (sem máscara) se o descritor for nulo,
 * inválido ou de `kind` desconhecido — nunca lança.
 */
export function toBuiMask(descriptor: MaskDescriptor | null | undefined): BdlMask | null {
  if (!descriptor) return null;
  try {
    switch (descriptor.kind) {
      case 'pattern':
        return patternMask(descriptor.pattern, { uppercase: descriptor.uppercase });
      case 'number':
        return numberMask({
          prefix: descriptor.prefix,
          thousandSeparator: descriptor.thousandSeparator,
          decimalSeparator: descriptor.decimalSeparator,
          precision: descriptor.precision,
        });
      case 'phone':
        return phoneMask(descriptor.countryIso as CountryCode | undefined, {
          format: descriptor.format,
        });
      case 'date':
        return dateMask(descriptor.mode as MaskitoDateMode | undefined);
      case 'time':
        return timeMask(descriptor.mode as MaskitoTimeMode | undefined);
      default:
        return null;
    }
  } catch {
    return null;
  }
}
