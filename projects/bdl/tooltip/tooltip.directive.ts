import { ComponentPortal } from '@angular/cdk/portal';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import {
  DestroyRef,
  Directive,
  ElementRef,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

import { BdlTooltipPanel } from './tooltip-panel.component';
import { TooltipPlacement, toTooltipPositions } from './tooltip.positions';

let nextId = 0;

/**
 * Forma DIRETIVA do tooltip — mesma aparência e comportamento do `bdl-tooltip`,
 * aplicada direto no elemento.
 *
 * ```html
 * <bdl-button [bdlTooltip]="'Explica o botão'" bdlTooltipPlacement="top">…</bdl-button>
 * ```
 *
 * Existe porque o `bdl-tooltip` é ENVELOPE (`<ng-content/>` dentro de um span
 * que escuta o hover), e uma diretiva não consegue envelopar o próprio host.
 * Sem esta forma, nenhuma diretiva conseguiria explicar o elemento em que está
 * — foi o que obrigou o `title` nativo na diretiva de permissão.
 *
 * O mesmo padrão do `matTooltip`; renderiza o `bdl-tooltip-panel`, então o
 * visual é o do design system, não uma segunda implementação.
 *
 * Cuidado de acessibilidade: o gatilho é o HOST, que não é o controle
 * desabilitado — elemento `disabled` não recebe hover nem foco, e o tooltip
 * que justifica o bloqueio nunca apareceria.
 */
@Directive({
  selector: '[bdlTooltip]',
  exportAs: 'bdlTooltip',
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(focusin)': 'show()',
    '(focusout)': 'hide()',
    '[attr.aria-describedby]': 'isOpen() ? tooltipId : null',
  },
})
export class BdlTooltipDirective {
  private readonly overlay = inject(Overlay);
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly bdlTooltip = input<string>('');
  readonly bdlTooltipPlacement = input<TooltipPlacement>('auto');
  readonly bdlTooltipShowArrow = input(false, { transform: booleanAttribute });
  readonly bdlTooltipMargin = input(8);

  /**
   * Texto imposto por uma diretiva hospedeira (via `hostDirectives`).
   *
   * Tem precedência sobre o input: quem hospeda — a diretiva de permissão, por
   * exemplo — é que sabe o motivo, e o template do consumidor não deveria
   * precisar repeti-lo. `null` devolve o controle ao input.
   */
  readonly contentOverride = signal<string | null>(null);

  protected readonly tooltipId = `bdl-tooltip-${nextId++}`;
  private readonly open = signal(false);
  readonly isOpen = this.open.asReadonly();

  private readonly text = computed(() => this.contentOverride() ?? this.bdlTooltip());
  /** Sem texto não há o que mostrar — e o hover não deve abrir caixa vazia. */
  private readonly enabled = computed(() => this.text().trim().length > 0);

  private overlayRef: OverlayRef | null = null;
  private panelRef: { setInput: (name: string, value: unknown) => void } | null = null;

  constructor() {
    // Texto mudou com o tooltip aberto (ex.: a permissão foi concedida durante
    // o hover): atualiza, ou fecha se não há mais o que dizer.
    effect(() => {
      const content = this.text();
      if (!this.open()) return;
      if (!this.enabled()) {
        this.hide();
        return;
      }
      this.panelRef?.setInput('content', content);
    });

    inject(DestroyRef).onDestroy(() => this.dispose());
  }

  protected show(): void {
    if (!this.enabled() || this.overlayRef) return;

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.host)
        .withPositions(toTooltipPositions(this.bdlTooltipPlacement(), this.bdlTooltipMargin())),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      panelClass: 'bdl-root',
      hasBackdrop: false,
    });

    const ref = this.overlayRef.attach(new ComponentPortal(BdlTooltipPanel));
    ref.setInput('content', this.text());
    ref.setInput('showArrow', this.bdlTooltipShowArrow());
    ref.setInput('tooltipId', this.tooltipId);
    this.panelRef = ref;
    this.open.set(true);
  }

  protected hide(): void {
    this.dispose();
    this.open.set(false);
  }

  private dispose(): void {
    this.overlayRef?.dispose();
    this.overlayRef = null;
    this.panelRef = null;
  }
}
