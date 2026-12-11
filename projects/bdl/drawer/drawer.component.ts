import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { Select } from '@epogram/bdl/select';
import { TranslateModule } from '@ngx-translate/core';

export type DrawerAnchor = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'default' | 'full' | 'auto' | (string & {});
export type DrawerCloseSource = 'closeButton' | 'backdrop' | 'escape';

const SIZE_DIM: Record<string, string> = {
  default: '500px',
  full: '100%',
  auto: 'auto',
};

const CLOSE_ICON =
  'M7.29289 7.29289C7.68342 6.90237 8.31658 6.90237 8.70711 7.29289L12 10.5858L15.2929 7.29289C15.6834 6.90237 16.3166 6.90237 16.7071 7.29289C17.0976 7.68342 17.0976 8.31658 16.7071 8.70711L13.4142 12L16.7071 15.2929C17.0976 15.6834 17.0976 16.3166 16.7071 16.7071C16.3166 17.0976 15.6834 17.0976 15.2929 16.7071L12 13.4142L8.70711 16.7071C8.31658 17.0976 7.68342 17.0976 7.29289 16.7071C6.90237 16.3166 6.90237 15.6834 7.29289 15.2929L10.5858 12L7.29289 8.70711C6.90237 8.31658 6.90237 7.68342 7.29289 7.29289Z';

@Component({
  selector: 'bdl-drawer',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './drawer.component.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (shouldRender()) {
      <div class="bdl-drawer__root" [class.bdl-drawer__root--open]="isOpen()" data-baseweb="drawer">
        <div
          class="bdl-drawer__backdrop"
          [class.bdl-drawer__backdrop--hidden]="!showBackdrop()"
          [class.bdl-drawer__backdrop--visible]="isOpen()"
          [class.bdl-drawer__backdrop--animate]="animate()"
          (click)="onBackdropClick()"
        ></div>
        <div
          class="bdl-drawer__container"
          [class]="containerClass()"
          [style]="containerStyle()"
          role="dialog"
          [attr.aria-modal]="true"
          [attr.aria-label]="ariaLabel()"
          (click)="$event.stopPropagation()"
        >
          @if (closeable()) {
            <button
              class="bdl-drawer__close"
              type="button"
              [attr.aria-label]="'common.close' | translate"
              (click)="drawerClose.emit('closeButton')"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
                <path [attr.d]="closeIconPath" />
              </svg>
            </button>
          }
          <div class="bdl-drawer__body">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
})
export class BdlDrawer {
  readonly isOpen = input(false, { transform: booleanAttribute });
  readonly anchor = input<DrawerAnchor>('right');
  readonly size = input<DrawerSize>('default');
  readonly showBackdrop = input(true, { transform: booleanAttribute });
  readonly animate = input(true, { transform: booleanAttribute });
  readonly closeable = input(true, { transform: booleanAttribute });
  /**
   * Nome acessível do diálogo.
   *
   * `role="dialog"` sem nome é violação séria (AXE: aria-dialog-name) — o leitor de
   * tela anuncia "diálogo" e não diz de quê. O rótulo vem de fora porque só quem
   * abre a gaveta sabe o que ela contém; nulo mantém o comportamento de antes, para
   * não mexer nas gavetas que já existiam.
   */
  readonly ariaLabel = input<string | null>(null);
  readonly renderAll = input(false, { transform: booleanAttribute });
  /** Extra CSS styles applied to the drawer container (mirrors React overrides.DrawerContainer.style). */
  readonly containerStyleOverride = input<Record<string, string> | null>(null);
  readonly drawerClose = output<DrawerCloseSource>();

  protected readonly closeIconPath = CLOSE_ICON;

  protected readonly shouldRender = computed(() => this.renderAll() || this.isOpen());

  protected readonly containerClass = computed(() => {
    const parts = [
      'bdl-drawer__container',
      `bdl-drawer__container--${this.anchor()}`,
    ];
    if (this.isOpen()) parts.push('bdl-drawer__container--open');
    if (this.animate()) parts.push('bdl-drawer__container--animate');
    return parts.join(' ');
  });

  protected readonly containerStyle = computed(() => {
    const s = this.size();
    const anchor = this.anchor();
    const dim = SIZE_DIM[s] ?? s;
    const sizeStyle = anchor === 'left' || anchor === 'right' ? { width: dim } : { height: dim };
    const override = this.containerStyleOverride();
    return override ? { ...sizeStyle, ...override } : sizeStyle;
  });

  protected onBackdropClick(): void {
    this.drawerClose.emit('backdrop');
  }

  protected onEscape(): void {
    if (this.isOpen()) this.drawerClose.emit('escape');
  }
}

export { Button, Select };
