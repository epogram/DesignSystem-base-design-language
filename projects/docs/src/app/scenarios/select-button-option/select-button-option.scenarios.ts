import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { SelectButtonOption } from '@epogram/bdl/select-button-option';

/**
 * Cenários do SelectButtonOption — grupo de seleção única (tipo de conteúdo).
 * O componente é controlado: `selected` é input e o clique emite `clicked`.
 * O cenário guarda a opção escolhida e seleciona ao clicar (exatamente uma ativa).
 */
@Component({
  selector: 'bdl-s-select-button-option',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SelectButtonOption],
  template: `<div style="display:flex;gap:8px;padding:16px;max-width:360px">
    <bdl-select-button-option
      [selected]="kind() === 'video'"
      icon="videocam"
      label="Vídeo"
      (clicked)="kind.set('video')"
    />
    <bdl-select-button-option
      [selected]="kind() === 'artigo'"
      icon="article"
      label="Artigo"
      (clicked)="kind.set('artigo')"
    />
    <bdl-select-button-option
      [selected]="kind() === 'curso'"
      icon="school"
      label="Curso"
      (clicked)="kind.set('curso')"
    />
  </div>`,
})
export class SelectButtonOptionScenario {
  readonly kind = signal<'video' | 'artigo' | 'curso'>('artigo');
}

/**
 * Cenário de seleção múltipla — várias opções podem ficar ativas ao mesmo tempo.
 * Cada clique alterna a opção de forma independente (toggle), sem exclusão mútua.
 */
@Component({
  selector: 'bdl-s-select-button-option-multi',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [SelectButtonOption],
  template: `<div style="display:flex;gap:8px;padding:16px;max-width:480px">
    <bdl-select-button-option
      [selected]="selected().has('video')"
      icon="videocam"
      label="Vídeo"
      (clicked)="toggle('video')"
    />
    <bdl-select-button-option
      [selected]="selected().has('artigo')"
      icon="article"
      label="Artigo"
      (clicked)="toggle('artigo')"
    />
    <bdl-select-button-option
      [selected]="selected().has('curso')"
      icon="school"
      label="Curso"
      (clicked)="toggle('curso')"
    />
    <bdl-select-button-option
      [selected]="selected().has('podcast')"
      icon="podcasts"
      label="Podcast"
      (clicked)="toggle('podcast')"
    />
  </div>`,
})
export class SelectButtonOptionMultiScenario {
  readonly selected = signal<ReadonlySet<string>>(new Set(['artigo', 'curso']));

  toggle(value: string): void {
    this.selected.update((set) => {
      const next = new Set(set);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }
}
