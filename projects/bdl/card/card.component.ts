import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, input } from '@angular/core';

/**
 * Card — clone de `baseui/card`. `<section>` (borda 2px, raio 12, overflow hidden) com
 * `headerImage` (topo) + Contents (margem 16) contendo `title` + conteúdo projetado
 * (`[bdlCardThumbnail]`/`[bdlCardTitle]`/`[bdlCardBody]`/`[bdlCardAction]`). **Aproximação:**
 * o `header-level` (Title vira H1/H2/H3 via LevelContext React) é renderizado como H1. Nenhum token novo.
 */
@Component({
  selector: 'bdl-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './card.component.scss',
  template: `
    @if (headerImage()) {
      <img class="bdl-card__header-image" [src]="headerImage()" [attr.alt]="headerAlt() || null" />
    }
    <div class="bdl-card__contents">
      @if (title()) {
        <h1 class="bdl-card__title">{{ title() }}</h1>
      }
      <ng-content />
    </div>
  `,
  host: { 'data-baseweb': 'card', class: 'bdl-card' },
})
export class BdlCard {
  readonly headerImage = input<string>();
  readonly headerAlt = input<string>();
  readonly title = input<string>();
}

@Directive({ selector: 'img[bdlCardThumbnail]', host: { class: 'bdl-card__thumbnail' } })
export class BdlCardThumbnail {}

@Directive({ selector: '[bdlCardTitle]', host: { class: 'bdl-card__title' } })
export class BdlCardTitle {}

@Directive({ selector: '[bdlCardBody]', host: { class: 'bdl-card__body' } })
export class BdlCardBody {}

@Directive({ selector: '[bdlCardAction]', host: { class: 'bdl-card__action' } })
export class BdlCardAction {}
