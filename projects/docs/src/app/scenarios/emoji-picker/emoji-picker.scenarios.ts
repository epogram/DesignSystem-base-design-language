import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { EmojiPicker } from '@epogram/bdl/emoji-picker';

/**
 * Cenário do EmojiPicker — o painel aberto ao lado de um campo de exemplo.
 *
 * O campo existe para mostrar o que o componente NÃO faz: ele emite o caractere,
 * e é o consumidor que decide onde ele entra. Aqui a escolha vai para o fim do
 * texto; num campo de verdade, para a posição do cursor.
 */
@Component({
  selector: 'bdl-s-emoji-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [EmojiPicker],
  template: `<div style="display:flex;gap:24px;align-items:flex-start;padding:16px;flex-wrap:wrap">
    <bdl-emoji-picker (emojiSelect)="append($event)" />

    <p
      style="min-width:200px;min-height:44px;margin:0;padding:12px;border-radius:8px;font-size:20px;background:var(--bdl-background-secondary);color:var(--bdl-content-primary)"
    >
      {{ text() || '—' }}
    </p>
  </div>`,
})
export class EmojiPickerScenario {
  protected readonly text = signal('');

  protected append(emoji: string): void {
    this.text.update((current) => current + emoji);
  }
}
