import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Button } from '@epogram/bdl/button';
import { Kind } from '@epogram/bdl/button';
import { TranslateModule } from '@ngx-translate/core';

export type ModalSize = 'default' | 'full' | 'auto';
export type ModalRole = 'dialog' | 'alertdialog';
export type ModalCloseSource = 'closeButton' | 'backdrop' | 'escape';

const CLOSE_ICON =
  'M7.29289 7.29289C7.68342 6.90237 8.31658 6.90237 8.70711 7.29289L12 10.5858L15.2929 7.29289C15.6834 6.90237 16.3166 6.90237 16.7071 7.29289C17.0976 7.68342 17.0976 8.31658 16.7071 8.70711L13.4142 12L16.7071 15.2929C17.0976 15.6834 17.0976 16.3166 16.7071 16.7071C16.3166 17.0976 15.6834 17.0976 15.2929 16.7071L12 13.4142L8.70711 16.7071C8.31658 17.0976 7.68342 17.0976 7.29289 16.7071C6.90237 16.3166 6.90237 15.6834 7.29289 15.2929L10.5858 12L7.29289 8.70711C6.90237 8.31658 6.90237 7.68342 7.29289 7.29289Z';

// ── BdlModal ──────────────────────────────────────────────────────────────────

@Component({
  selector: 'bdl-modal',
  imports: [TranslateModule, CdkTrapFocus],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './modal.component.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (mounted()) {
    <div
      class="bdl-modal__root"
      data-baseweb="modal"
      [class.bdl-modal__root--open]="isOpen()"
    >
      <div
        class="bdl-modal__container"
        [class.bdl-modal__container--open]="isOpen()"
        [class.bdl-modal__container--animate]="animate()"
        (click)="onBackdropClick()"
      >
        <div
          #dialog
          cdkTrapFocus
          class="bdl-modal__dialog"
          [class.bdl-modal__dialog--open]="isOpen()"
          [class.bdl-modal__dialog--animate]="animate()"
          [class.bdl-modal__dialog--size-full]="size() === 'full'"
          [class.bdl-modal__dialog--size-auto]="size() === 'auto'"
          [attr.role]="role()"
          aria-modal="true"
          aria-labelledby="bdl-modal-header"
          tabindex="-1"
          (click)="$event.stopPropagation()"
        >
          @if (closeable()) {
            <button
              class="bdl-modal__close"
              type="button"
              [attr.aria-label]="'common.close' | translate"
              (click)="close('closeButton')"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
                <path [attr.d]="closeIconPath" />
              </svg>
            </button>
          }
          <ng-content />
        </div>
      </div>
    </div>
    }
  `,
})
export class BdlModal {
  readonly isOpen = input(false, { transform: booleanAttribute });
  readonly closeable = input(true, { transform: booleanAttribute });
  readonly animate = input(true, { transform: booleanAttribute });
  readonly size = input<ModalSize>('default');
  readonly role = input<ModalRole>('dialog');

  readonly modalClose = output<ModalCloseSource>();

  protected readonly closeIconPath = CLOSE_ICON;

  /**
   * Estado `mounted` do baseweb: o modal só existe no DOM enquanto montado. Ao fechar,
   * mantém montado durante a transição de saída (timing400 = 400ms) e então desmonta —
   * caso contrário o `DialogContainer` (tela cheia, `pointer-events: auto`) continuaria
   * capturando cliques/scroll mesmo invisível, travando a página.
   */
  protected readonly mounted = signal(false);
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private static readonly ANIMATION_MS = 400;

  /**
   * Foco (WCAG 2.4.3 e o padrão de diálogo modal da WAI-ARIA):
   * - ao abrir, o foco entra no diálogo — a menos que a tela que abriu já o tenha posto num campo de dentro;
   * - enquanto aberto, o Tab não sai dele (`cdkTrapFocus` no diálogo);
   * - ao fechar, o foco volta para quem abriu — a menos que a tela já o tenha levado para outro lugar.
   * O "a menos que" preserva as telas que já cuidavam do foco à mão antes desta regra existir.
   */
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  private opener: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const open = this.isOpen();
      untracked(() => {
        if (this.closeTimer) {
          clearTimeout(this.closeTimer);
          this.closeTimer = null;
        }
        if (open) {
          if (!this.mounted()) this.rememberOpener();
          this.mounted.set(true);
          afterNextRender(() => this.focusInside(), { injector: this.injector });
        } else if (this.mounted()) {
          this.restoreFocus();
          if (this.animate()) {
            this.closeTimer = setTimeout(() => {
              this.mounted.set(false);
              this.closeTimer = null;
            }, BdlModal.ANIMATION_MS);
          } else {
            this.mounted.set(false);
          }
        }
      });
    });
  }

  close(source: ModalCloseSource): void {
    this.modalClose.emit(source);
  }

  private rememberOpener(): void {
    const active = this.document.activeElement;
    this.opener = active instanceof HTMLElement && active !== this.document.body ? active : null;
  }

  /** Leva o foco para o diálogo, se ele ainda não estiver lá dentro. */
  private focusInside(): void {
    const dialog = this.dialog()?.nativeElement;
    if (!dialog || !this.isOpen()) return;
    if (dialog.contains(this.document.activeElement)) return;
    dialog.focus();
  }

  /** Devolve o foco a quem abriu, se ele ainda estiver no diálogo (ou perdido no `body`). */
  private restoreFocus(): void {
    const opener = this.opener;
    this.opener = null;
    if (!opener?.isConnected) return;
    const active = this.document.activeElement;
    const dialog = this.dialog()?.nativeElement;
    const focusIsLost = !active || active === this.document.body || !!dialog?.contains(active);
    if (focusIsLost) opener.focus();
  }

  protected onBackdropClick(): void {
    if (this.closeable()) this.close('backdrop');
  }

  protected onEscape(): void {
    if (this.isOpen() && this.closeable()) this.close('escape');
  }
}

// ── BdlModalHeader ────────────────────────────────────────────────────────────

@Component({
  selector: 'bdl-modal-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<div class="bdl-modal-header" id="bdl-modal-header"><ng-content /></div>`,
})
export class BdlModalHeader {}

// ── BdlModalBody ──────────────────────────────────────────────────────────────

@Component({
  selector: 'bdl-modal-body',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<div class="bdl-modal-body"><ng-content /></div>`,
})
export class BdlModalBody {}

// ── BdlModalFooter ────────────────────────────────────────────────────────────

@Component({
  selector: 'bdl-modal-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `<div class="bdl-modal-footer"><ng-content /></div>`,
})
export class BdlModalFooter {}

// ── BdlModalButton ────────────────────────────────────────────────────────────

@Component({
  selector: 'bdl-modal-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Button],
  template: `
    <bdl-button [kind]="kind()" (buttonClick)="onClick()">
      <ng-content />
    </bdl-button>
  `,
})
export class BdlModalButton {
  /** Espelha o default do baseweb: ModalButton repassa props ao Button, cujo kind default é primary (preto). */
  readonly kind = input<Kind>('primary');
  readonly buttonClick = output<void>();
  protected onClick(): void { this.buttonClick.emit(); }
}
