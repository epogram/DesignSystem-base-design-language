import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, model, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from '@epogram/bdl/button';
import { Select, Option } from '@epogram/bdl/select';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

/**
 * Pagination — fiel ao baseui/pagination.
 * Estrutura: [◁ Prev] · <Select página> · "of N" · [Next ▷], com botões tertiary.
 */
@Component({
  selector: 'bdl-pagination',
  exportAs: 'bdlPagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, FormsModule, Button, Select],
  template: `
    <div class="bdl-pg bdl-pg--{{ size() }}" data-baseweb="pagination">
      <bdl-button
        kind="tertiary"
        [size]="size()"
        [disabled]="current() <= 1"
        [attr.aria-label]="'bdl.pagination.prev' | translate: { current: current(), total: numPages() }"
        (buttonClick)="go(current() - 1)"
      >
        <span bdlStartEnhancer class="material-symbols-rounded">chevron_left</span>{{ prevLabel() }}
      </bdl-button>

      <div class="bdl-pg__dropdown">
        <bdl-select
          [options]="options()"
          [clearable]="false"
          [ngModel]="String(current())"
          (ngModelChange)="go(+$event)"
          [attr.aria-label]="'bdl.pagination.page' | translate: { current: current(), total: numPages() }"
        />
      </div>

      <span class="bdl-pg__max" aria-hidden="true">{{ preposition() }} {{ numPages() }}</span>

      <bdl-button
        kind="tertiary"
        [size]="size()"
        [disabled]="current() >= numPages()"
        [attr.aria-label]="'bdl.pagination.next' | translate: { current: current(), total: numPages() }"
        (buttonClick)="go(current() + 1)"
      >
        {{ nextLabel() }}<span bdlEndEnhancer class="material-symbols-rounded">chevron_right</span>
      </bdl-button>
    </div>
  `,
  styles: `
    .bdl-pg { display:flex; align-items:center; font:var(--bdl-font-LabelMedium); color:var(--bdl-background-inverse-primary, var(--bdl-content-primary)); }
    .bdl-pg__dropdown { margin:0 var(--bdl-sizing-scale300) 0 var(--bdl-sizing-scale600); }
    .bdl-pg__dropdown bdl-select .bdl-select__control { min-width:0; }
    /* Select da paginação é tertiary: fundo transparente, cinza só no hover/open, sem borda; seta escura. */
    .bdl-pg__dropdown .bdl-select__control { background:transparent; color:var(--bdl-button-tertiary-text); box-shadow:none; }
    .bdl-pg__dropdown .bdl-select__control:hover:not(:disabled) { background:transparent; box-shadow:inset 999px 999px 0 var(--bdl-overlay-hover); }
    .bdl-pg__dropdown .bdl-select__control[data-open] { background:transparent; box-shadow:inset 999px 999px 0 var(--bdl-overlay-hover); }
    .bdl-pg__dropdown .bdl-select__arrow { color:var(--bdl-button-tertiary-text); }
    /* Select control acompanha a altura do size (fiel ao baseui: mini 32 / compact 36 / default 48 / large 60). */
    .bdl-pg--mini    .bdl-pg__dropdown .bdl-select__control { min-height:32px; }
    .bdl-pg--compact .bdl-pg__dropdown .bdl-select__control { min-height:36px; }
    .bdl-pg--default .bdl-pg__dropdown .bdl-select__control { min-height:48px; }
    .bdl-pg--large   .bdl-pg__dropdown .bdl-select__control { min-height:60px; }
    .bdl-pg__max { margin:0 var(--bdl-sizing-scale600) 0 var(--bdl-sizing-scale300); white-space:nowrap; }
    .bdl-pg .material-symbols-rounded { font-size:24px; }
  `,
})
export class Pagination {
  private readonly translate = inject(TranslateService);

  readonly numPages = input<number>(5);
  readonly current = model<number>(1);
  readonly size = input<'mini' | 'compact' | 'default' | 'large'>('default');
  readonly prevLabel = input<string>(this.translate.instant('common.previous'));
  readonly nextLabel = input<string>(this.translate.instant('common.nextPage'));
  readonly preposition = input<string>(this.translate.instant('common.of'));

  protected readonly String = String;
  protected readonly options = computed<Option[]>(() =>
    Array.from({ length: this.numPages() }, (_, i) => ({ id: `${i + 1}`, label: `${i + 1}` }))
  );

  protected go(p: number): void {
    if (Number.isFinite(p) && p >= 1 && p <= this.numPages()) this.current.set(p);
  }
}

@Component({
  selector: 'bdl-s-pagination', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [Pagination],
  // Clone fiel da pagination.scenario.tsx: mini / compact / default / large, todas numPages=10.
  template: `
    <bdl-pagination size="mini" [numPages]="10" [current]="1" />
    <bdl-pagination size="compact" [numPages]="10" [current]="1" />
    <bdl-pagination size="default" [numPages]="10" [current]="1" />
    <bdl-pagination size="large" [numPages]="10" [current]="1" />
  `,
})
export class PaginationScenario {}
