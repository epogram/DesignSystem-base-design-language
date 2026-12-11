import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewEncapsulation,
  contentChild,
  effect,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BdlDrawer } from '@epogram/bdl/drawer';
import { Button } from '@epogram/bdl/button';
import { BdlFlyoutNav } from './flyout-nav.component';
import { MenuComponentRegistry, MenuItem, MenuSection } from './flyout-menu.model';

/**
 * FlyoutMenu — gaveta (off-canvas) com a navegação drill-down (bdl-flyout-nav).
 * Cópia BDL fiel de @shared/.../drawer-menu, desacoplada: reusa `bdl-drawer` e
 * `bdl-button`. Estilo via --bdl-* (bdl-tokens). Seletor bdl-flyout-menu.
 */
@Component({
  selector: 'bdl-flyout-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlDrawer, Button, BdlFlyoutNav, NgTemplateOutlet, TranslateModule],
  template: `
    <bdl-drawer
      [isOpen]="open()"
      [anchor]="anchor()"
      [size]="size()"
      [closeable]="false"
      [renderAll]="true"
      (drawerClose)="close()"
    >
      <div class="flyout-menu">
        <div class="flyout-menu__header">
          <button
            class="flyout-menu__back"
            type="button"
            [attr.aria-label]="(nav()?.canGoBack() ? 'common.back' : 'bdl.flyout.closeMenu') | translate"
            (click)="onBack()"
          >
            <span class="material-symbols-rounded" aria-hidden="true">arrow_left_alt</span>
          </button>
          <span class="flyout-menu__title">{{ nav()?.currentTitle() | translate }}</span>
          <bdl-button kind="tertiary" shape="circle" [ariaLabel]="'common.close' | translate" (buttonClick)="close()">
            <span class="material-symbols-rounded" aria-hidden="true">close</span>
          </bdl-button>
        </div>

        <div class="flyout-menu__body">
          <bdl-flyout-nav
            [sections]="sections()"
            [loading]="loading()"
            [componentRegistry]="componentRegistry()"
            (sectionOpen)="sectionOpen.emit($event)"
            (itemActivate)="itemActivate.emit($event)"
            (closed)="close()"
          />
        </div>

        @if (footerTpl()) {
          <div class="flyout-menu__footer">
            <ng-container [ngTemplateOutlet]="footerTpl()!" />
          </div>
        }
      </div>
    </bdl-drawer>
  `,
  styles: `
    /* O FlyoutMenu ocupa toda a gaveta — remove a margem padrão do corpo do bdl-drawer. */
    bdl-flyout-menu .bdl-drawer__body { margin: 0; }

    /* Abertura/fechamento mais suave. Com [renderAll] o painel fica montado fora da
       tela, então a transição de slide/fade realmente roda (sem o "snap" de entrada).
       Painel desliza com desaceleração; o backdrop faz um fade um pouco mais rápido. */
    bdl-flyout-menu .bdl-drawer__container--animate {
      transition-duration: 460ms;
      transition-timing-function: var(--bdl-ease-decelerate);
    }
    bdl-flyout-menu .bdl-drawer__backdrop--animate {
      transition-duration: 380ms;
      transition-timing-function: var(--bdl-ease-out);
    }

    /* Respeita quem prefere menos movimento: transição quase imediata. */
    @media (prefers-reduced-motion: reduce) {
      bdl-flyout-menu .bdl-drawer__container--animate,
      bdl-flyout-menu .bdl-drawer__backdrop--animate {
        transition-duration: 1ms;
      }
    }

    /* Largura: 40% em tablet/desktop (via [size]); 100% em mobile (< --bdl-breakpoint-medium).
       O bdl-drawer aplica a largura inline no container, então o mobile precisa de !important. */
    @media (max-width: 599.98px) {
      bdl-flyout-menu .bdl-drawer__container--left,
      bdl-flyout-menu .bdl-drawer__container--right {
        width: 100% !important;
      }
    }

    bdl-flyout-menu .flyout-menu { display: flex; flex-direction: column; height: 100%; min-height: 0; }

    bdl-flyout-menu .flyout-menu__header {
      display: flex;
      align-items: center;
      width: 100%;
      gap: var(--bdl-sizing-scale300);
      padding: var(--bdl-sizing-scale500) var(--bdl-sizing-scale600);
      border-bottom: 0;
      flex-shrink: 0;
    }
    bdl-flyout-menu .flyout-menu__back {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--bdl-content-primary);
      padding: 0;
      border-radius: 50%;
      flex-shrink: 0;
      transition: background var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-flyout-menu .flyout-menu__back:hover { background: var(--bdl-background-secondary); }
    bdl-flyout-menu .flyout-menu__back:focus-visible { outline: 2px solid var(--bdl-destaque); outline-offset: 2px; }
    bdl-flyout-menu .flyout-menu__back .material-symbols-rounded { font-size: 1.5rem; }
    bdl-flyout-menu .flyout-menu__title {
      flex: 1;
      font: var(--bdl-font-HeadingXSmall);
      color: var(--bdl-content-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    bdl-flyout-menu .flyout-menu__body { flex: 1; min-height: 0; overflow-y: auto; }

    bdl-flyout-menu .flyout-menu__footer {
      display: flex;
      align-items: center;
      gap: var(--bdl-sizing-scale300);
      padding: var(--bdl-sizing-scale600);
      border-top: 1px solid var(--bdl-border-transparent);
      flex-shrink: 0;
    }
  `,
})
export class BdlFlyoutMenu {
  /** Aberto/fechado (two-way). Era `visible` no original. */
  readonly open = model(false);
  readonly sections = input.required<MenuSection[]>();
  readonly loading = input(false);
  /** Allow-list nome → classe para itens `component` (repassada ao bdl-flyout-nav). */
  readonly componentRegistry = input<MenuComponentRegistry>({});
  readonly anchor = input<'left' | 'right'>('left');
  /** Largura em tablet/desktop. Em mobile (< 600px) o CSS força 100%. */
  readonly size = input<string>('40%');

  readonly sectionOpen = output<string>();
  readonly itemActivate = output<MenuItem>();
  readonly closed = output<void>();

  protected readonly nav = viewChild(BdlFlyoutNav);
  protected readonly footerTpl = contentChild<TemplateRef<unknown>>('flyoutFooter');

  constructor() {
    // Com [renderAll] o bdl-flyout-nav permanece montado entre aberturas, então
    // o navState não é recriado. Reabrir sempre no nível raiz mantém o comportamento
    // anterior (o menu abre nas seções, não onde parou no drill-down).
    effect(() => {
      if (this.open()) this.nav()?.reset();
    });
  }

  onBack(): void {
    const nav = this.nav();
    if (nav?.canGoBack()) {
      nav.goBack();
    } else {
      this.close();
    }
  }

  close(): void {
    this.open.set(false);
    this.closed.emit();
  }
}
