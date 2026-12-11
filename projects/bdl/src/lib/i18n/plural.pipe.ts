import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { countText } from './bdl-i18n';

/**
 * `{{ 'community.stats.answers' | plural: total }}` → "1 resposta" / "3 respostas".
 * Pura: os textos chegam antes da primeira tela, e trocar de idioma recarrega a página.
 */
@Pipe({ name: 'plural' })
export class PluralPipe implements PipeTransform {
  private readonly translate = inject(TranslateService);

  transform(base: string, count: number | null | undefined, params?: Record<string, unknown>): string {
    return countText(this.translate, count, base, params);
  }
}
