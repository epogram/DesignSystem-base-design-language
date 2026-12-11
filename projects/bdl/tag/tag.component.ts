import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, computed, contentChild, input, output } from '@angular/core';
import { BdlAlert, BdlArrowLeft, BdlDelete } from '@epogram/bdl/icon';

export type TagActionIcon = 'delete' | 'alert' | 'arrowLeft';

export type TagKind = 'neutral' | 'primary' | 'accent' | 'positive' | 'warning' | 'negative';
export type TagSize = 'small' | 'medium' | 'large';

/**
 * `rectangle` é o baseui original (cantos de 4/8px). `pill` arredonda por completo.
 *
 * É variação de FORMA, não um componente novo: cor, tamanho, ✕ e start enhancer são os
 * mesmos, e um `bdl-tag-rounded` duplicaria o arquivo inteiro para mudar um raio — com
 * a garantia de que os dois iriam divergir na primeira correção feita só num deles.
 */
export type TagShape = 'rectangle' | 'pill';
/**
 * `tertiary` não vem do baseui/tag — reaproveita os tokens do kind tertiary do
 * botão (`--bdl-button-tertiary-*`): fill transparente e texto em content-primary.
 * Como não carrega cor semântica, todos os `kind` ficam iguais nesta hierarquia;
 * quando o estado precisar de cor, use `secondary` ou `primary`.
 */
export type TagHierarchy = 'primary' | 'secondary' | 'tertiary';

/** Marcador do start enhancer do Tag: `<span bdlTagStart>…</span>`. */
@Directive({ selector: '[bdlTagStart]' })
export class BdlTagStart {}

/**
 * Tag — clone fiel do `baseui/tag` (kinds deprecated usados nas stories). Pílula com
 * `kind` (cor), `hierarchy` (secondary=outlined/claro, primary=solid, tertiary=sem
 * fundo), `size` (small/medium/large), `disabled`, `closeable` (✕ DeleteIcon) e
 * `startEnhancer`.
 */
@Component({
  selector: 'bdl-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlDelete, BdlAlert, BdlArrowLeft],
  styleUrl: './tag.component.scss',
  template: `
    @if (start()) {
      <span class="bdl-tag__start"><ng-content select="[bdlTagStart]" /></span>
    }
    <span class="bdl-tag__label"><ng-content /></span>
    @if (closeable() && !disabled()) {
      <span class="bdl-tag__action" role="button" aria-label="remove" tabindex="0" (click)="actionClick.emit()">
        @switch (actionIcon()) {
          @case ('alert') { <bdl-alert [size]="iconSize()" /> }
          @case ('arrowLeft') { <bdl-arrow-left [size]="iconSize()" /> }
          @default { <bdl-delete [size]="iconSize()" /> }
        }
      </span>
    }
  `,
  host: {
    'data-baseweb': 'tag',
    '[class]': 'classes()',
    '[attr.aria-disabled]': 'disabled() ? true : null',
  },
})
export class BdlTag {
  readonly kind = input<TagKind>('neutral');
  readonly size = input<TagSize>('small');
  readonly hierarchy = input<TagHierarchy>('secondary');
  /** Forma da pílula. Padrão `rectangle` (baseui); `pill` arredonda por completo. */
  readonly shape = input<TagShape>('rectangle');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly closeable = input(true, { transform: booleanAttribute });
  readonly clickable = input(false, { transform: booleanAttribute });
  /** Ícone da ação (✕ padrão; `alert`/`arrowLeft` = override do ActionIcon). */
  readonly actionIcon = input<TagActionIcon>('delete');
  readonly actionClick = output<void>();

  protected readonly start = contentChild(BdlTagStart);
  protected readonly iconSize = computed(() => (this.size() === 'large' ? 18 : this.size() === 'medium' ? 16 : 14));

  private variantClass(): string {
    switch (this.hierarchy()) {
      case 'primary':
        return 'bdl-tag--solid';
      case 'tertiary':
        return 'bdl-tag--ghost';
      default:
        return 'bdl-tag--subtle';
    }
  }

  protected readonly classes = computed(() =>
    [
      'bdl-tag',
      `bdl-tag--${this.kind()}`,
      `bdl-tag--${this.size()}`,
      `bdl-tag--${this.shape()}`,
      this.disabled() ? 'bdl-tag--disabled' : this.variantClass(),
    ].join(' '),
  );
}
