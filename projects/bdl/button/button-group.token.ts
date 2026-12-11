import { InjectionToken, Signal } from '@angular/core';

export interface BdlButtonGroupConfig {
  kind: Signal<string>;
  size: Signal<string>;
  shape: Signal<string>;
  disabled: Signal<boolean>;
  effectiveSelected: Signal<number | number[] | undefined>;
  registerChild: () => number;
  onChildClick: (index: number) => void;
}

export const BUI_BTN_GRP = new InjectionToken<BdlButtonGroupConfig>('BUI_BTN_GRP');
