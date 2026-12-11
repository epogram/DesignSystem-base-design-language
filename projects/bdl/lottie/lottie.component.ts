import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  input,
  viewChild,
} from '@angular/core';
import type { AnimationItem } from 'lottie-web';

/**
 * Lottie — animação vetorial a partir de um JSON. Porte BDL do
 * `app-lottie-player` do app-pin, com três diferenças que importam:
 *
 * 1. `lottie-web` entra por import dinâmico. A biblioteca é pesada e só faz sentido
 *    quando uma animação vai de fato aparecer — deixá-la estática puxaria o peso
 *    dela para dentro do chunk de quem apenas importa este componente.
 * 2. Respeita `prefers-reduced-motion`: quem pediu menos movimento recebe o primeiro
 *    quadro parado, não a animação em loop.
 * 3. A animação é decorativa (`aria-hidden`). Quem carrega o significado é o texto
 *    ao lado dela — um `<h2>` com `aria-live` no caso das telas de estado. Sem isso,
 *    o leitor de tela anunciaria um bloco de SVG sem nome.
 *
 * Trocar `path` recarrega a animação; sair de cena destrói a instância.
 * Seletor `bdl-lottie`.
 */
@Component({
  selector: 'bdl-lottie',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div
      #container
      class="bdl-lottie__stage"
      [style.width]="size()"
      [style.height]="size()"
      aria-hidden="true"
    ></div>
  `,
  styles: `
    bdl-lottie {
      display: block;
    }
    bdl-lottie .bdl-lottie__stage {
      max-width: 100%;
    }
    bdl-lottie .bdl-lottie__stage svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
})
export class BdlLottie {
  /** URL do JSON da animação (ex.: `/animations/trophy.json`). */
  readonly path = input.required<string>();
  readonly loop = input(true);
  readonly speed = input(1);
  /** Lado do quadrado da animação; os JSONs do projeto são todos quadrados. */
  readonly size = input('180px');

  private readonly container = viewChild.required<ElementRef<HTMLDivElement>>('container');

  constructor() {
    afterRenderEffect((onCleanup) => {
      const host = this.container().nativeElement;
      const path = this.path();
      const loop = this.loop();
      const speed = this.speed();

      // Trocar de animação antes de a anterior terminar de carregar não pode deixar
      // as duas montadas no mesmo container: quem chega atrasado desiste.
      let cancelled = false;
      let animation: AnimationItem | undefined;

      const reduceMotion =
        typeof matchMedia === 'function' &&
        matchMedia('(prefers-reduced-motion: reduce)').matches;

      void import('lottie-web')
        .then(({ default: lottie }) => {
          if (cancelled) return;

          animation = lottie.loadAnimation({
            container: host,
            renderer: 'svg',
            path,
            loop: reduceMotion ? false : loop,
            autoplay: !reduceMotion,
          });

          if (reduceMotion) {
            // Primeiro quadro parado: a ilustração continua ali, sem movimento.
            animation.goToAndStop(0, true);
          } else {
            animation.setSpeed(speed);
          }
        })
        .catch(() => {
          // Animação é enfeite: se o chunk não carregar, a tela de estado continua
          // legível pelo título e pelo texto. Nada a fazer além de não quebrar.
        });

      onCleanup(() => {
        cancelled = true;
        animation?.destroy();
        host.replaceChildren();
      });
    });
  }
}
