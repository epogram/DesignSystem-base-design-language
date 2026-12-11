import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  effect,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { TranslateModule } from '@ngx-translate/core';

/**
 * BottomSheet — painel que desliza de baixo (padrão mobile), com backdrop, alça de
 * arrastar e arrastar-para-fechar. Componente novo do BDL. Two-way `[(open)]`,
 * conteúdo projetado, estilo via --bdl-* (bdl-tokens). Seletor bdl-bottom-sheet.
 */
@Component({
  selector: 'bdl-bottom-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '(document:keydown.escape)': 'onEscape()' },
  imports: [TranslateModule, CdkScrollable],
  template: `
    @if (visible()) {
      <div
        class="bdl-bsheet__backdrop"
        [class.bdl-bsheet__backdrop--show]="expanded()"
        (click)="onBackdrop()"
        aria-hidden="true"
      ></div>

      <div
        class="bdl-bsheet__panel"
        [class.bdl-bsheet__panel--dragging]="dragging()"
        [style.transform]="expanded() ? 'translateY(' + dragY() + 'px)' : 'translateY(100%)'"
        [style.height]="height() === 'auto' ? null : height()"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title() || ('bdl.bottomSheet.aria' | translate)"
      >
        @if (showHandle()) {
          <div
            class="bdl-bsheet__grip"
            (pointerdown)="onPointerDown($event)"
            (pointermove)="onPointerMove($event)"
            (pointerup)="onPointerUp()"
            (pointercancel)="onPointerUp()"
          >
            <div class="bdl-bsheet__handle" aria-hidden="true"></div>
          </div>
        }

        @if (title()) {
          <div class="bdl-bsheet__header"><h2 class="bdl-bsheet__title">{{ title() }}</h2></div>
        }

        <!--
          cdkScrollable: o corpo do sheet rola e hospeda gatilhos de overlay (o menu
          de inscrição da Watch, por exemplo). Sem registrar no ScrollDispatcher o
          balão fica parado enquanto o conteúdo desliza sob ele.
        -->
        <div class="bdl-bsheet__content" cdkScrollable><ng-content /></div>
      </div>
    }
  `,
  styles: `
    .bdl-bsheet__backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--bdl-z-modal);
      background: var(--bdl-background-overlay);
      opacity: 0;
      transition: opacity var(--bdl-timing-300) var(--bdl-ease-out);
    }
    .bdl-bsheet__backdrop--show { opacity: 1; }

    .bdl-bsheet__panel {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: calc(var(--bdl-z-modal) + 1);
      max-width: 560px;
      margin: 0 auto;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      background: var(--bdl-background-primary);
      border-radius: var(--bdl-radius-500) var(--bdl-radius-500) 0 0;
      box-shadow: var(--bdl-shadow-deep-above);
      transform: translateY(100%);
      transition: transform var(--bdl-timing-300) var(--bdl-ease-decelerate);
      will-change: transform;
    }
    .bdl-bsheet__panel--dragging { transition: none; }

    .bdl-bsheet__grip {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--bdl-sizing-scale400) 0 var(--bdl-sizing-scale200);
      cursor: grab;
      touch-action: none;
      flex-shrink: 0;
    }
    .bdl-bsheet__grip:active { cursor: grabbing; }
    .bdl-bsheet__handle {
      width: 36px;
      height: 4px;
      border-radius: 9999px;
      background: var(--bdl-gray-300);
    }

    .bdl-bsheet__header {
      padding: var(--bdl-sizing-scale300) var(--bdl-sizing-scale600) var(--bdl-sizing-scale500);
      flex-shrink: 0;
    }
    .bdl-bsheet__title { margin: 0; font: var(--bdl-font-HeadingSmall); color: var(--bdl-content-primary); }

    .bdl-bsheet__content {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 0 var(--bdl-sizing-scale600) var(--bdl-sizing-scale700);
    }
  `,
})
export class BdlBottomSheet {
  /** Aberto/fechado (two-way). */
  readonly open = model(false);
  /** Título opcional no cabeçalho. */
  readonly title = input('');
  /** Permite fechar por backdrop / arrastar / Esc. */
  readonly dismissible = input(true);
  /** Mostra a alça de arrastar. */
  readonly showHandle = input(true);
  /** Altura do painel ('auto' = altura do conteúdo; ex.: '60%', '420px'). */
  readonly height = input<string>('auto');

  readonly closed = output<void>();

  protected readonly visible = signal(false); // presença no DOM (mantém na saída)
  protected readonly expanded = signal(false); // estado aberto (translateY 0)
  protected readonly dragging = signal(false);
  protected readonly dragY = signal(0);

  private startY = 0;
  private closeTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      if (this.open()) {
        clearTimeout(this.closeTimer);
        this.visible.set(true);
        // dois rAF garantem que a transição de entrada rode.
        requestAnimationFrame(() => requestAnimationFrame(() => this.expanded.set(true)));
      } else {
        this.expanded.set(false);
        this.closeTimer = setTimeout(() => {
          this.visible.set(false);
          this.dragY.set(0);
        }, 260);
      }
    });
  }

  close(): void {
    this.open.set(false);
    this.closed.emit();
  }

  protected onBackdrop(): void {
    if (this.dismissible()) this.close();
  }

  protected onEscape(): void {
    if (this.open() && this.dismissible()) this.close();
  }

  protected onPointerDown(event: PointerEvent): void {
    if (!this.dismissible()) return;
    this.dragging.set(true);
    this.startY = event.clientY;
    (event.target as Element).setPointerCapture?.(event.pointerId);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.dragging()) return;
    this.dragY.set(Math.max(0, event.clientY - this.startY));
  }

  protected onPointerUp(): void {
    if (!this.dragging()) return;
    this.dragging.set(false);
    if (this.dragY() > 120) {
      this.close(); // a animação de saída continua a partir da posição arrastada
    } else {
      this.dragY.set(0); // volta ao topo
    }
  }
}
