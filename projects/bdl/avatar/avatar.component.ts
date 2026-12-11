import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, linkedSignal } from '@angular/core';
import { initialsOf, toneOf } from '@epogram/bdl';

/** Gera a inicial a partir do nome (1ª letra da 1ª palavra, maiúscula). */
function getInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

/**
 * Avatar — clone fiel do `baseui/avatar`. Mostra a imagem (círculo) quando ela carrega;
 * em falha/ausência de `src`, exibe as iniciais sobre fundo `backgroundInversePrimary`.
 * `size` aceita label de `theme.sizing` (`scale*`) ou valor CSS direto. Estilo via tokens.
 *
 * Duas extensões da Epogram, ambas opcionais (sem elas o avatar é o do Base Web):
 *
 * - `tone="auto"`: sem foto, duas iniciais sobre um dos sete tons de `bdl-tones.scss`,
 *   escolhido pelo nome — a mesma pessoa tem sempre a mesma cor. A letra cresce com o
 *   círculo (36% do diâmetro) em vez de ficar presa ao tamanho de parágrafo.
 * - `shape="rounded"`: quadrado de canto arredondado (28% do lado), para EMPRESA. Pessoa
 *   é círculo; a forma diz quem é quem antes do nome.
 */
@Component({
  selector: 'bdl-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './avatar.component.scss',
  template: `
    <img
      class="bdl-avatar__img"
      [class.bdl-avatar__img--loaded]="imageLoaded()"
      [attr.alt]="name()"
      [attr.src]="src() || null"
      (load)="imageLoaded.set(true)"
      (error)="imageLoaded.set(false)"
    />
    @if (!imageLoaded()) {
      <div class="bdl-avatar__initials">{{ displayInitials() }}</div>
    }
  `,
  host: {
    'data-baseweb': 'avatar',
    class: 'bdl-avatar',
    '[attr.role]': 'imageLoaded() ? null : "img"',
    '[attr.aria-label]': 'imageLoaded() ? null : name()',
    // O tom entra por ESTILO, e não por `[class]`: ligar a classe inteira do host
    // apagaria a classe que cada tela põe no <bdl-avatar> do template.
    '[style.background-color]': 'imageLoaded() ? null : background()',
    '[style.--bdl-avatar-ink]': 'ink()',
    '[class.bdl-avatar--toned]': 'tone() === "auto"',
    '[class.bdl-avatar--rounded]': 'shape() === "rounded"',
    '[style.--bdl-avatar-dim]': 'dim()',
    // Sempre — com ou sem imagem. Era condicional, e no estado COM imagem o círculo
    // passava a ser dimensionado pela `img`, que o reset global deixava encolher.
    '[style.width]': 'dim()',
    '[style.height]': 'dim()',
  },
})
export class Avatar {
  /** Texto alternativo da imagem; base para as iniciais quando não há `initials`. */
  readonly name = input('');
  /** Sobrescreve a geração da inicial a partir do `name`. */
  readonly initials = input<string>();
  /** Largura/altura: label `theme.sizing` (`scale*`) ou valor CSS. Default `scale1000`. */
  readonly size = input<string>('scale1000');
  /** Imagem a exibir. */
  readonly src = input<string>();
  /** `'auto'`: iniciais coloridas pelo nome (extensão da Epogram). Ausente = o fundo inverso do Base Web. */
  readonly tone = input<'auto' | undefined>();
  /** `'rounded'`: quadrado de canto arredondado, para empresa (extensão da Epogram). */
  readonly shape = input<'circle' | 'rounded'>('circle');

  /** Reinicia em `false` sempre que `src` muda; o evento `load` o promove a `true`. */
  protected readonly imageLoaded = linkedSignal<string | undefined, boolean>({
    source: () => this.src(),
    computation: () => false,
  });

  protected readonly dim = computed(() => {
    const s = this.size();
    return /^scale\d+$/.test(s) ? `var(--bdl-sizing-${s})` : s;
  });
  protected readonly displayInitials = computed(
    () => this.initials() || (this.tone() ? initialsOf(this.name()) : getInitial(this.name())),
  );
  private readonly toneIndex = computed(() => (this.tone() === 'auto' ? toneOf(this.name()) : null));
  protected readonly background = computed(() => {
    const index = this.toneIndex();
    return index === null ? 'var(--bdl-background-inverse-primary)' : `var(--bdl-tone-${index}-bg)`;
  });
  /** A cor das iniciais. `null` deixa a do Base Web (`contentInversePrimary`). */
  protected readonly ink = computed(() => {
    const index = this.toneIndex();
    return index === null ? null : `var(--bdl-tone-${index}-fg)`;
  });
}
