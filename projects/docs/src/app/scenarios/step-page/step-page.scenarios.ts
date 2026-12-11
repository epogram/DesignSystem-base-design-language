import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  signal,
} from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { StepPage, StepDef } from '@epogram/bdl/step-page';

/**
 * Cenários do StepPage — stepper navegável com confirmação final.
 * O StepPage é controlado (`steps` + `activeStep` são inputs). O cenário guarda a
 * etapa atual num signal e oferece Voltar/Avançar; na última etapa o botão primário
 * vira "Confirmar" (e depois "Confirmado"), concluindo o fluxo.
 */
@Component({
  selector: 'bdl-s-step-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [StepPage, Button],
  template: `<div style="padding:16px;max-width:560px;display:flex;flex-direction:column;gap:32px">
    <bdl-step-page [steps]="steps" [activeStep]="activeKey()" [completed]="confirmed()">
      @if (confirmed()) {
        <p
          style="display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;color:var(--bdl-destaque);font-weight:600;margin:0"
        >
          <span class="material-symbols-rounded" aria-hidden="true">check_circle</span>
          Etapas concluídas e confirmadas!
        </p>
      } @else {
        <p style="text-align:center;color:var(--bdl-content-secondary);margin:0">
          Conteúdo da etapa "{{ current().label }}" projetado aqui.
        </p>
      }
    </bdl-step-page>

    <div style="display:flex;justify-content:space-between;gap:12px">
      <bdl-button kind="secondary" [disabled]="isFirst()" (buttonClick)="prev()">Voltar</bdl-button>
      <bdl-button kind="primary" [disabled]="confirmed()" (buttonClick)="onPrimary()">{{
        primaryLabel()
      }}</bdl-button>
    </div>
  </div>`,
})
export class StepPageScenario {
  protected readonly steps: StepDef[] = [
    { key: 'info', index: 1, label: 'Informações' },
    { key: 'review', index: 2, label: 'Revisão' },
    { key: 'confirm', index: 3, label: 'Confirmação' },
  ];

  protected readonly activeIndex = signal(0);
  protected readonly confirmed = signal(false);

  protected readonly current = computed(() => this.steps[this.activeIndex()]);
  protected readonly activeKey = computed(() => this.current().key);
  protected readonly isFirst = computed(() => this.activeIndex() === 0);
  protected readonly isLast = computed(() => this.activeIndex() === this.steps.length - 1);
  protected readonly primaryLabel = computed(() =>
    this.confirmed() ? 'Confirmado' : this.isLast() ? 'Confirmar' : 'Avançar',
  );

  prev(): void {
    this.confirmed.set(false);
    this.activeIndex.update((i) => Math.max(0, i - 1));
  }

  next(): void {
    this.activeIndex.update((i) => Math.min(this.steps.length - 1, i + 1));
  }

  onPrimary(): void {
    if (this.isLast()) {
      this.confirmed.set(true);
    } else {
      this.next();
    }
  }
}
