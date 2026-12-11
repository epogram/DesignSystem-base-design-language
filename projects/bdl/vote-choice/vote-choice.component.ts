import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, output } from '@angular/core';

export interface VoteChoiceOption {
  name: string;
  code: string;
}

/**
 * VoteChoice — o campo Voto do formulário (doc/v3/programacao/plano-noticias-formulario-de-voto, Fase 1).
 *
 * As opções são caixinhas de toque, lado a lado (empilham quando não cabem). Escolha única: tocar numa
 * marca essa e desmarca a outra; tocar de novo na marcada desmarca — não votar também é resposta.
 *
 * Por isso não é um grupo de rádio (rádio não desmarca): cada caixinha é um botão de alternar
 * (`aria-pressed`), dentro de um grupo nomeado pela pergunta. Tab passa por elas; Enter ou Espaço
 * alterna. A marcada se lê sem depender de cor: borda grossa e o ícone de confirmado.
 */
@Component({
  selector: 'bdl-vote-choice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './vote-choice.component.scss',
  template: `
    <div class="bdl-vote-choice" role="group" [attr.aria-labelledby]="labelledby() || null" [attr.aria-label]="ariaLabel() || null">
      @for (option of options(); track option.code) {
        <button
          type="button"
          class="bdl-vote-choice__option"
          [class.bdl-vote-choice__option--on]="option.code === value()"
          [attr.aria-pressed]="option.code === value() ? 'true' : 'false'"
          [disabled]="disabled()"
          (click)="toggle(option.code)"
        >
          <span class="bdl-vote-choice__text">{{ option.name }}</span>
          <span class="material-symbols-rounded bdl-vote-choice__icon" aria-hidden="true">{{
            option.code === value() ? 'check_circle' : 'radio_button_unchecked'
          }}</span>
        </button>
      }
    </div>
  `,
})
export class BdlVoteChoice {
  readonly options = input.required<readonly VoteChoiceOption[]>();
  /** O código da opção escolhida; vazio = nenhuma. */
  readonly value = input<string>('');
  /** O id do texto da pergunta, que dá nome ao grupo. */
  readonly labelledby = input<string>('');
  readonly ariaLabel = input<string>('');
  readonly disabled = input<boolean>(false);

  /** O código escolhido, ou `''` quando a pessoa desmarcou. */
  readonly valueChange = output<string>();

  protected toggle(code: string): void {
    if (this.disabled()) return;
    this.valueChange.emit(code === this.value() ? '' : code);
  }
}
