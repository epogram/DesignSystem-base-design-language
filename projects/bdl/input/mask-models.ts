import type { MaskitoOptions } from '@maskito/core';
import {
  maskitoDate,
  type MaskitoDateMode,
  maskitoNumber,
  maskitoParseNumber,
  maskitoTime,
  type MaskitoTimeMode,
} from '@maskito/kit';
import { maskitoPhone } from '@maskito/phone';
import type { CountryCode } from 'libphonenumber-js/core';
import metadata from 'libphonenumber-js/min/metadata';

/**
 * Modelo de máscara consumido pelo `bdl-input`.
 *
 * O componente é apenas o "motor": recebe um {@link BdlMask} e aplica. Toda a
 * inteligência (qual é o formato e como extrair o valor limpo) mora aqui, como
 * dados. Adicionar uma máscara nova = criar uma função que devolve um `BdlMask`,
 * sem tocar no componente. Os modelos são tree-shakeable — uma tela só carrega
 * o que importa.
 */
export interface BdlMask {
  /** Opções do motor Maskito (formatação + posição do cursor). */
  options: MaskitoOptions;
  /**
   * Extrai o valor "limpo" (sem máscara) do texto formatado. Quando ausente, o
   * `bdl-input` emite o próprio texto formatado em `rawValueChange`.
   */
  unmask?: (masked: string) => string;
}

const onlyDigits = (v: string): string => v.replace(/\D/g, '');

export interface PatternMaskParams {
  /** Converte o valor para maiúsculas (ex.: CPA argentino `C1010AAZ`). */
  uppercase?: boolean;
}

/**
 * Máscara a partir de um pattern simples:
 * `0`/`9` = dígito · `A`/`a` = letra · `*` = alfanumérico · demais caracteres = literais.
 * Ex.: `patternMask('00/00/0000')`, `patternMask('A0000AAA', { uppercase: true })`.
 */
export function patternMask(pattern: string, params: PatternMaskParams = {}): BdlMask {
  const mask = Array.from(pattern, (ch) => {
    if (ch === '0' || ch === '9') return /\d/;
    if (ch === 'A' || ch === 'a') return /[a-zA-Z]/;
    if (ch === '*') return /[a-zA-Z0-9]/;
    return ch;
  });
  const options: MaskitoOptions = params.uppercase
    ? { mask, postprocessors: [({ value, selection }) => ({ value: value.toUpperCase(), selection })] }
    : { mask };
  return { options, unmask: (v) => v.replace(/[^a-zA-Z0-9]/g, '') };
}

/** CPF brasileiro: `000.000.000-00`. Valor limpo: só dígitos. */
export function cpfMask(): BdlMask {
  return { ...patternMask('000.000.000-00'), unmask: onlyDigits };
}

/** CNPJ brasileiro: `00.000.000/0000-00`. Valor limpo: só dígitos. */
export function cnpjMask(): BdlMask {
  return { ...patternMask('00.000.000/0000-00'), unmask: onlyDigits };
}

/**
 * Data (Maskito kit), com validação de dia/mês. `mode` default `'dd/mm/yyyy'`.
 * Valor limpo: o próprio texto formatado (ex.: `'31/12/2025'`).
 */
export function dateMask(mode: MaskitoDateMode = 'dd/mm/yyyy', separator = '/'): BdlMask {
  return { options: maskitoDate({ mode, separator }) };
}

/**
 * Hora (Maskito kit), com validação de horas/minutos. `mode` default `'HH:MM'`.
 * Valor limpo: o próprio texto formatado (ex.: `'23:59'`).
 */
export function timeMask(mode: MaskitoTimeMode = 'HH:MM'): BdlMask {
  return { options: maskitoTime({ mode }) };
}

export interface NumberMaskParams {
  /** Prefixo exibido (ex.: `'R$ '`, `'US$ '`, `'$ '`). */
  prefix?: string;
  /** Separador de milhar (default `'.'`). */
  thousandSeparator?: string;
  /** Separador decimal (default `','`). */
  decimalSeparator?: string;
  /** Casas decimais (default `2`). */
  precision?: number;
}

/**
 * Número/moeda genérico (Maskito kit). Configurável por separadores/prefixo/casas
 * — base para qualquer moeda ou locale. Valor limpo: número normalizado com ponto
 * decimal (ex.: `'1234.56'`).
 */
export function numberMask(params: NumberMaskParams = {}): BdlMask {
  const { prefix = '', thousandSeparator = '.', decimalSeparator = ',', precision = 2 } = params;
  const numberParams = {
    prefix,
    thousandSeparator,
    decimalSeparator,
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  };
  return {
    options: maskitoNumber(numberParams),
    unmask: (masked) => {
      const n = maskitoParseNumber(masked, numberParams);
      return Number.isNaN(n) ? '' : String(n);
    },
  };
}

export interface PriceMaskParams {
  /** Prefixo exibido (default `'R$ '`). */
  prefix?: string;
  /** Casas decimais (default `2`). */
  precision?: number;
}

/** Preço em Real — preset de {@link numberMask} (`R$ `, milhar `.`, decimal `,`). */
export function priceMask(params: PriceMaskParams = {}): BdlMask {
  const { prefix = 'R$ ', precision = 2 } = params;
  return numberMask({ prefix, precision, thousandSeparator: '.', decimalSeparator: ',' });
}

export interface PhoneMaskParams {
  /**
   * Formato:
   * - `'INTERNATIONAL'` (default): inclui o código do país no campo (`+55 11 ...`);
   *   valor limpo em E.164 (`+5511...`).
   * - `'NATIONAL'`: omite o código do país (ex.: para uso com seletor de país ao
   *   lado); requer `countryIsoCode`. Valor limpo = dígitos nacionais.
   */
  format?: 'INTERNATIONAL' | 'NATIONAL';
}

/**
 * Telefone internacional (libphonenumber-js). Formata conforme o país; sem
 * `countryIsoCode`, deduz o formato pelo código discado (`+55 ...`).
 */
export function phoneMask(countryIsoCode?: CountryCode, params: PhoneMaskParams = {}): BdlMask {
  const national = params.format === 'NATIONAL';
  return {
    options: maskitoPhone({
      countryIsoCode,
      metadata,
      ...(national ? { format: 'NATIONAL' as const, strict: true } : {}),
    }),
    unmask: (masked) => {
      const d = onlyDigits(masked);
      if (!d) return '';
      return national ? d : `+${d}`;
    },
  };
}
