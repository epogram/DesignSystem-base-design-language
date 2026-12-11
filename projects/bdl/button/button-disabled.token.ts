import { InjectionToken, Signal } from '@angular/core';

/**
 * Fonte externa de desabilitação para `bdl-button`.
 *
 * Permite que uma diretiva ancestral desabilite os botões abaixo dela sem
 * precisar escrever no input `disabled` — inputs de signal são readonly de fora.
 * Entra num OR com `disabled` do próprio botão: quem desabilita, desabilita.
 *
 * Existe separado de `BUI_BTN_GRP` de propósito. Aquele token governa também
 * kind/size/shape/seleção; usá-lo só para desabilitar sequestraria o
 * `isSelected` do botão e atropelaria um `bdl-button-group` real ao redor.
 */
export interface BdlDisabledSource {
  readonly disabled: Signal<boolean>;
}

export const BDL_DISABLED_SOURCE = new InjectionToken<BdlDisabledSource>('BDL_DISABLED_SOURCE');
