import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { ToggleCheck } from '@epogram/bdl/toggle-check';

/**
 * Cenários do ToggleCheck — off / on / desabilitado.
 * O ToggleCheck é controlado: `checked` é input e o clique emite `checkedChange`.
 * O cenário guarda o estado de cada toggle e alterna ao clicar (independentes).
 */
@Component({
  selector: 'bdl-s-toggle-check',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ToggleCheck],
  template: `<div style="display:flex;gap:16px;align-items:center;padding:16px">
    <bdl-toggle-check
      [checked]="first()"
      ariaLabel="Primeiro"
      (checkedChange)="first.set($event)"
    />
    <bdl-toggle-check
      [checked]="second()"
      ariaLabel="Segundo"
      (checkedChange)="second.set($event)"
    />
    <bdl-toggle-check [checked]="true" [disabled]="true" ariaLabel="Desabilitado" />
  </div>`,
})
export class ToggleCheckScenario {
  readonly first = signal(false);
  readonly second = signal(true);
}
