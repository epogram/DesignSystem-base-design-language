import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  OnInit,
  input,
  output,
  signal,
} from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlButtonGroup } from '@epogram/bdl/button-group';
import { BdlPopover } from '@epogram/bdl/popover';
import { TranslateModule } from '@ngx-translate/core';

/**
 * ButtonInscription — botão Inscrever-se / Inscrito (com menu de cancelar).
 * Migração do @shared/components/button-inscription para o BDL: estilos via --bdl-*.
 * API preservada. Seletor bdl-button-inscription; classe ButtonInscription.
 */
@Component({
  selector: 'bdl-button-inscription',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, Button, BdlButtonGroup, BdlPopover],
  template: `
    <div class="btn-inscription">
      @if (!isSubscribed()) {
        <button
          class="btn-inscription__btn flex align-center justify-center radius-5 px-4"
          type="button"
          (click)="subscribe()"
        >
          {{ 'bdl.inscription.subscribe' | translate }}
        </button>
      } @else {
        <!--
          O menu vai num overlay do CDK (bdl-popover) em vez de um dropdown próprio
          posicionado à mão. Este botão é usado dentro de containers que quebram
          conteúdo posicionado: o bottom sheet da Watch tem transform, que rouba o
          bloco contentor de position:fixed, e a barra do canal rola na horizontal, e
          todo container rolável recorta o que transborda. Um overlay portado para o
          fim do body não é alcançado por nenhum dos dois.

          Modo controlado (isOpen + isOpenChange): isMenuOpen segue sendo a fonte da
          verdade, então os métodos públicos continuam abrindo e fechando.

          accessibilityType="none" pelo mesmo motivo da toolbar do canal: role=menu
          pede filhos menuitem, e o que está aqui é um grupo de botões. Quem nomeia a
          lista é o rótulo do bdl-button-group.
        -->
        <bdl-popover
          placement="bottomRight"
          accessibilityType="none"
          [isOpen]="isMenuOpen()"
          (isOpenChange)="isMenuOpen.set($event)"
        >
          <button
            class="btn-inscription__btn flex align-center gap-1 radius-5 px-4"
            type="button"
            [attr.aria-expanded]="isMenuOpen()"
          >
            <span class="material-symbols-rounded btn-inscription__bell">notifications</span>
            <span class="material-symbols-rounded">expand_more</span>
          </button>

          <div bdlPopoverContent class="bdl-popover__menu">
            <bdl-button-group kind="tertiary" [ariaLabel]="'bdl.inscription.aria' | translate">
              <bdl-button [block]="true" (buttonClick)="unsubscribe()">
                {{ 'bdl.inscription.cancel' | translate }}
              </bdl-button>
            </bdl-button-group>
          </div>
        </bdl-popover>
      }
    </div>
  `,
  styleUrl: './button-inscription.component.scss',
})
export class ButtonInscription implements OnInit {
  readonly subscribed = input(false);

  readonly subscribedChange = output<boolean>();

  readonly isSubscribed = signal(false);
  readonly isMenuOpen = signal(false);

  ngOnInit(): void {
    this.isSubscribed.set(this.subscribed());
  }

  subscribe(): void {
    this.isSubscribed.set(true);
    this.subscribedChange.emit(true);
  }

  unsubscribe(): void {
    this.isSubscribed.set(false);
    this.isMenuOpen.set(false);
    this.subscribedChange.emit(false);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  enable(): void {}
  disable(): void {}

  resetToInitialState(): void {
    this.isSubscribed.set(this.subscribed());
    this.isMenuOpen.set(false);
  }

  isRequired(): boolean {
    return false;
  }
}
