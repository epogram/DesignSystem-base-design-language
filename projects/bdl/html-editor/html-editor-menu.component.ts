import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { HeMenuCloseReason, HeMenuItem } from './html-editor.model';

/** Panel que passou da borda da janela vira para dentro; alto demais ganha rolagem. */
export function fitPanel(panel: HTMLElement, submenu = false): void {
  panel.style.removeProperty('left');
  panel.style.removeProperty('right');
  panel.style.removeProperty('max-height');
  panel.style.removeProperty('overflow-y');
  const rect = panel.getBoundingClientRect();
  const view = panel.ownerDocument.defaultView;
  if (!view) return;
  if (rect.right > view.innerWidth - 8) {
    if (submenu) {
      panel.style.left = 'auto';
      panel.style.right = '100%';
    } else {
      panel.style.left = 'auto';
      panel.style.right = '0';
    }
  }
  const room = view.innerHeight - rect.top - 8;
  if (rect.height > room && room > 160) {
    panel.style.maxHeight = `${room}px`;
    panel.style.overflowY = 'auto';
  }
}

/**
 * Menu do editor (padrão ARIA "menu"): ↑/↓ andam, Home/End vão às pontas, → abre o submenu, ← volta,
 * Esc fecha e devolve o foco a quem abriu, Tab sai. Os itens não tomam o foco do texto no clique do mouse
 * (`mousedown` cancelado): a seleção do editor continua onde estava.
 */
@Component({
  selector: 'bdl-he-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <ul
      class="bdl-he-menu"
      [class.bdl-he-menu--sub]="submenu()"
      role="menu"
      [attr.aria-label]="label()"
      (keydown)="onKeydown($event)"
    >
      @for (item of items(); track item.id) {
        @if (item.separatorBefore && !$first) {
          <li role="separator" class="bdl-he-menu__separator"></li>
        }
        <li role="none" class="bdl-he-menu__entry">
          <button
            type="button"
            class="bdl-he-menu__item"
            tabindex="-1"
            [attr.role]="item.checked === undefined ? 'menuitem' : item.radio ? 'menuitemradio' : 'menuitemcheckbox'"
            [attr.aria-checked]="item.checked === undefined ? null : item.checked"
            [attr.aria-disabled]="item.disabled ? true : null"
            [attr.aria-haspopup]="item.children ? 'menu' : null"
            [attr.aria-expanded]="item.children ? openChild() === item.id : null"
            [attr.data-item]="item.id"
            (mousedown)="$event.preventDefault()"
            (mouseenter)="onHover(item)"
            (click)="activate(item)"
          >
            @if (item.swatch && !item.checked) {
              <span class="bdl-he-menu__swatch" aria-hidden="true" [style.background-color]="item.swatch"></span>
            } @else {
              <span class="bdl-he-menu__check material-symbols-rounded" aria-hidden="true">{{
                item.checked ? 'check' : item.icon ?? ''
              }}</span>
            }
            <span class="bdl-he-menu__label" [attr.style]="item.sampleStyle ?? null">{{ item.label }}</span>
            @if (item.shortcut) {
              <span class="bdl-he-menu__shortcut" aria-hidden="true">{{ item.shortcut }}</span>
            }
            @if (item.children) {
              <span class="bdl-he-menu__chevron material-symbols-rounded" aria-hidden="true">chevron_right</span>
            }
          </button>
          @if (item.children && openChild() === item.id) {
            <bdl-he-menu
              [items]="item.children"
              [label]="item.label"
              [submenu]="true"
              (activated)="activated.emit($event)"
              (closed)="onChildClosed(item, $event)"
            />
          }
        </li>
      }
    </ul>
  `,
})
export class HtmlEditorMenu {
  readonly items = input.required<readonly HeMenuItem[]>();
  readonly label = input<string>('');
  readonly submenu = input(false);
  /** Foca o primeiro item ao abrir (abertura pelo teclado ou pelo clique). */
  readonly autoFocus = input(true);

  readonly activated = output<HeMenuItem>();
  readonly closed = output<HeMenuCloseReason>();

  protected readonly openChild = signal<string | null>(null);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => {
      const panel = this.panel();
      if (panel) fitPanel(panel, this.submenu());
      if (this.autoFocus()) this.focusItem(0);
    });
  }

  private panel(): HTMLElement | null {
    return this.host.nativeElement.querySelector(':scope > .bdl-he-menu');
  }

  private buttons(): HTMLButtonElement[] {
    const panel = this.panel();
    return panel ? Array.from(panel.querySelectorAll<HTMLButtonElement>(':scope > li > .bdl-he-menu__item')) : [];
  }

  private focusItem(index: number): void {
    const buttons = this.buttons();
    if (!buttons.length) return;
    const i = (index + buttons.length) % buttons.length;
    buttons[i].focus();
  }

  protected onHover(item: HeMenuItem): void {
    this.openChild.set(item.children && !item.disabled ? item.id : null);
  }

  protected activate(item: HeMenuItem): void {
    if (item.disabled) return;
    if (item.children) {
      this.openChild.set(item.id);
      return;
    }
    this.activated.emit(item);
  }

  protected onChildClosed(item: HeMenuItem, reason: HeMenuCloseReason): void {
    this.openChild.set(null);
    if (reason === 'escape' || reason === 'left') {
      // Volta ao item que abriu o submenu.
      afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>(`[data-item="${item.id}"]`)?.focus(), {
        injector: this.injector,
      });
      return;
    }
    this.closed.emit(reason);
  }

  protected onKeydown(event: KeyboardEvent): void {
    // O submenu trata as próprias teclas; aqui só as do nível atual.
    const target = event.target as HTMLElement;
    const buttons = this.buttons();
    const index = buttons.indexOf(target as HTMLButtonElement);
    if (index < 0) return;
    const item = this.items()[index];
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusItem(index + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusItem(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        this.focusItem(0);
        break;
      case 'End':
        event.preventDefault();
        this.focusItem(buttons.length - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        if (item?.children && !item.disabled) {
          this.openChild.set(item.id);
        } else {
          this.closed.emit('right');
        }
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.closed.emit('left');
        break;
      case 'Escape':
        // Sem isso o Esc chega ao `document` e fecha o modal inteiro em volta do editor.
        event.preventDefault();
        event.stopPropagation();
        this.closed.emit('escape');
        break;
      case 'Tab':
        this.closed.emit('tab');
        break;
      default: {
        // Primeira letra leva ao próximo item que começa com ela.
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const key = event.key.toLocaleLowerCase('pt-BR');
          const items = this.items();
          for (let step = 1; step <= items.length; step += 1) {
            const i = (index + step) % items.length;
            if (items[i].label.toLocaleLowerCase('pt-BR').startsWith(key)) {
              this.focusItem(i);
              break;
            }
          }
        }
      }
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'ArrowRight', 'ArrowLeft'].includes(event.key)) {
      event.stopPropagation();
    }
  }
}
