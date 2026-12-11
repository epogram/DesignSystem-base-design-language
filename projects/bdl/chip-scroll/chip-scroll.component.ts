import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  ElementRef,
  effect,
  input,
  output,
  viewChild,
  viewChildren,
} from '@angular/core';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { TranslateModule } from '@ngx-translate/core';
import { SplitButton } from '@epogram/bdl/splitbutton';

export interface ChipItem {
  key: string;
  icon?: string;
  labelKey: string;
}

/**
 * ChipScroll — barra de chips rolável (arrasto + seleção). Migração do
 * @shared/components/chip-scroll para o BDL: estilos via --bdl-*. API preservada.
 * Seletor bdl-chip-scroll; classe ChipScroll. (Acompanha ChipScrollText.)
 */
@Component({
  selector: 'bdl-chip-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, CdkScrollable],
  styleUrl: './chip-scroll.component.scss',
  template: `
    <div class="chip-scroll-bar">
      <!--
        cdkScrollable: o track rola na horizontal e pode conter gatilhos de overlay
        vindos do conteúdo projetado. Sem registrar no ScrollDispatcher, um popover
        aberto aqui dentro ficaria parado enquanto o botão que o abriu desliza.
      -->
      <div class="chip-scroll-track" #track cdkScrollable>
        <!--
          Conteúdo projetado ANTES dos chips, dentro do mesmo track: é o que permite
          a um consumidor pôr ações na mesma faixa rolável em vez de abrir um segundo
          scroll ao lado. Como o track é o único elemento que rola, arrastar e o
          "trazer o chip selecionado para a vista" seguem valendo para a linha toda.

          Quem não projeta nada não muda: o slot fica vazio e o track segue só com os
          chips.
        -->
        <ng-content select="[chipScrollLeading]" />

        <!--
          Os chips ficam num grupo próprio para continuarem nomeáveis quando há
          conteúdo projetado ao lado: sem isso um rótulo no track cobriria também as
          ações, dizendo que elas são filtros. Sem ariaLabel não há role nem rótulo —
          um grupo anônimo só acrescentaria ruído na navegação.
        -->
        <span
          class="chip-scroll-group"
          [attr.role]="ariaLabel() ? 'group' : null"
          [attr.aria-label]="ariaLabel() || null"
        >
          @for (chip of chips(); track chip.key) {
            <button
              #chipBtn
              class="chip"
              [class.active]="selected() === chip.key"
              (click)="chipSelect.emit(chip.key)"
            >
              @if (chip.icon) {
                <span class="material-symbols-rounded">{{ chip.icon }}</span>
              }
              <span>{{ chip.labelKey | translate }}</span>
            </button>
          }
        </span>
      </div>
    </div>
  `,
})
export class ChipScroll {
  readonly chips = input.required<ChipItem[]>();
  readonly selected = input<string>('');
  /** Nomeia o conjunto de chips. Vazio → sem `role="group"`, para não criar ruído. */
  readonly ariaLabel = input<string>('');
  readonly chipSelect = output<string>();

  private readonly trackRef = viewChild<ElementRef<HTMLDivElement>>('track');
  private readonly chipRefs = viewChildren<ElementRef<HTMLButtonElement>>('chipBtn');

  constructor() {
    effect(() => {
      const selected = this.selected();
      const chips = this.chips();
      const refs = this.chipRefs();
      const track = this.trackRef()?.nativeElement;
      const idx = chips.findIndex((c) => c.key === selected);
      if (idx !== -1 && refs[idx] && track) {
        const chip = refs[idx].nativeElement;
        const chipLeft = chip.offsetLeft;
        const chipRight = chipLeft + chip.offsetWidth;
        const { scrollLeft, offsetWidth } = track;
        if (chipLeft < scrollLeft) {
          track.scrollLeft = chipLeft;
        } else if (chipRight > scrollLeft + offsetWidth) {
          track.scrollLeft = chipRight - offsetWidth;
        }
      }
    });

    effect((onCleanup) => {
      const track = this.trackRef()?.nativeElement;
      if (!track) return;

      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;
      let isDragging = false;

      const onMouseDown = (e: MouseEvent) => {
        isDown = true;
        isDragging = false;
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
        track.style.cursor = 'grabbing';
      };

      const onMouseUp = () => {
        if (!isDown) return;
        isDown = false;
        track.style.cursor = 'grab';
      };

      const onMouseMove = (e: MouseEvent) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = x - startX;
        if (Math.abs(walk) > 5) isDragging = true;
        track.scrollLeft = scrollLeft - walk;
      };

      const onClickCapture = (e: Event) => {
        if (isDragging) {
          e.stopPropagation();
          isDragging = false;
        }
      };

      track.addEventListener('mousedown', onMouseDown);
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      track.addEventListener('click', onClickCapture, true);

      onCleanup(() => {
        track.removeEventListener('mousedown', onMouseDown);
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        track.removeEventListener('click', onClickCapture, true);
      });
    });
  }

  enable(): void {}
  disable(): void {}
  resetToInitialState(): void {}
  isRequired(): boolean {
    return false;
  }
}

/**
 * ChipScrollText — variante do ChipScroll com chip de filtro (SplitButton) para
 * "Produto". Migração do @shared/components/chip-scroll (ChipScrollTextComponent).
 * Seletor bdl-chip-scroll-text; classe ChipScrollText.
 */
@Component({
  selector: 'bdl-chip-scroll-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, SplitButton],
  styleUrl: './chip-scroll.component.scss',
  template: `
    <div class="chip-scroll-bar">
      <div class="chip-scroll-track" #track>
        @for (chip of chips(); track chip.key) {
          @if (chip.labelKey == 'Produto') {
            <bdl-splitbutton
              #chipBtn
              [label]="chip.labelKey"
              [badge]="true"
              (mainClicked)="onEmpresasClick()"
            >
              <div
                style="display: flex !important; justify-content: space-between; align-items: center;"
              >
                <div class="" style="padding: 5px;">
                  <p
                    class="drawer-action-text"
                    style="font-size: 16px; font-weight: bold !important;"
                  >
                    Tema
                  </p>
                  <p style="font-size: 16px;"></p>
                </div>
                <div class="flex: 0 0 auto; width: 8.3333%;" style="padding: 8px;">
                  <div
                    style="display: flex !important; justify-content: flex-end !important; align-items: center !important; height: 100% !important; padding: 0rem !important;"
                  >
                    <span class="material-symbols-rounded">arrow_forward_ios</span>
                  </div>
                </div>
              </div>
              <br />
              <div
                style="display: flex !important; justify-content: space-between; align-items: center;"
              >
                <div class="" style="padding: 5px;">
                  <p
                    class="drawer-action-text"
                    style="font-size: 16px; font-weight: bold !important;"
                  >
                    Duração do video
                  </p>
                  <p style="font-size: 16px;"></p>
                </div>
                <div class="flex: 0 0 auto; width: 8.3333%;" style="padding: 8px;">
                  <div
                    style="display: flex !important; justify-content: flex-end !important; align-items: center !important; height: 100% !important; padding: 0rem !important;"
                  >
                    <span class="material-symbols-rounded">arrow_forward_ios</span>
                  </div>
                </div>
              </div>
              <br />
              <div
                style="display: flex !important; justify-content: space-between; align-items: center;"
              >
                <div class="" style="padding: 5px;">
                  <p
                    class="drawer-action-text"
                    style="font-size: 16px; font-weight: bold !important;"
                  >
                    Idioma
                  </p>
                  <p style="font-size: 16px;"></p>
                </div>
                <div class="flex: 0 0 auto; width: 8.3333%;" style="padding: 8px;">
                  <div
                    style="display: flex !important; justify-content: flex-end !important; align-items: center !important; height: 100% !important; padding: 0rem !important;"
                  >
                    <span class="material-symbols-rounded">arrow_forward_ios</span>
                  </div>
                </div>
              </div>
              <br />
            </bdl-splitbutton>
          } @else {
            <button
              #chipBtn
              class="chip"
              [class.active]="selected() === chip.key"
              (click)="chipSelect.emit(chip.key)"
            >
              <span>{{ chip.labelKey }}</span>
            </button>
          }
        }
      </div>
    </div>
  `,
})
export class ChipScrollText extends ChipScroll {
  onEmpresasClick() {}
}
