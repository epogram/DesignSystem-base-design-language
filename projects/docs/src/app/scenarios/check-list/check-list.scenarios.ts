import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { CheckList } from '@epogram/bdl/check-list';

/**
 * Cenários do CheckList — lista de itens alternáveis (toggle).
 * O CheckList é controlado: `selected` é input e o clique apenas emite `clicked`.
 * Aqui o cenário guarda o estado e alterna cada item ao clicar.
 */
@Component({
  selector: 'bdl-s-check-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CheckList],
  template: `<div style="display:flex;flex-direction:column;gap:8px;padding:16px;max-width:420px">
    <bdl-check-list
      [selected]="jsonSelected()"
      icon="description"
      label="JSON"
      description="Formato leve e legível"
      (clicked)="jsonSelected.set(!jsonSelected())"
    />
    <bdl-check-list
      [selected]="tsSelected()"
      icon="code"
      label="TypeScript"
      description="Tipagem estática"
      (clicked)="tsSelected.set(!tsSelected())"
    />
  </div>`,
})
export class CheckListScenario {
  readonly jsonSelected = signal(false);
  readonly tsSelected = signal(true);
}

/**
 * Cenário de seleção binária — escolha mutuamente exclusiva entre duas opções.
 * Sempre exatamente uma fica selecionada (comportamento tipo radio): clicar numa
 * opção a seleciona e desmarca a outra.
 */
@Component({
  selector: 'bdl-s-check-list-binary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CheckList],
  template: `<div style="display:flex;flex-direction:column;gap:8px;padding:16px;max-width:420px">
    <bdl-check-list
      [selected]="choice() === 'public'"
      icon="public"
      label="Público"
      description="Qualquer pessoa pode ver"
      ariaLabel="Visibilidade: Público"
      (clicked)="choice.set('public')"
    />
    <bdl-check-list
      [selected]="choice() === 'private'"
      icon="lock"
      label="Privado"
      description="Somente você tem acesso"
      ariaLabel="Visibilidade: Privado"
      (clicked)="choice.set('private')"
    />
  </div>`,
})
export class CheckListBinaryScenario {
  readonly choice = signal<'public' | 'private'>('public');
}
