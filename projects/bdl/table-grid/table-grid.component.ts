import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { BdlTriangleUp, BdlTriangleDown } from '@epogram/bdl/icon';
import type { SortDirection } from '@epogram/bdl/table';
import { TranslateModule } from '@ngx-translate/core';

/* ── StyledTable (CSS grid) ────────────────────────────────────────────────── */

@Directive({
  selector: 'bdl-styled-grid-table, [bdlStyledGridTable]',
  host: {
    'data-baseweb': 'table-grid',
    role: 'grid',
    class: 'bdl-tg__root',
    '[style.grid-template-columns]': 'gridTemplateColumns()',
  },
})
export class BdlStyledGridTable {
  readonly gridTemplateColumns = input<string>('repeat(auto-fill, 1fr)');
}

/* ── StyledHeadCell (sticky) ───────────────────────────────────────────────── */

@Directive({
  selector: 'bdl-styled-grid-head-cell, [bdlStyledGridHeadCell]',
  host: { role: 'columnheader', class: 'bdl-tg__head-cell' },
})
export class BdlStyledGridHeadCell {}

/* ── StyledBodyCell ────────────────────────────────────────────────────────── */

@Directive({
  selector: 'bdl-styled-body-cell, [bdlStyledBodyCell]',
  host: {
    role: 'gridcell',
    class: 'bdl-tg__body-cell',
    '[style.grid-column]': 'gridColumn()',
    '[style.grid-row]': 'gridRow()',
    '[class.bdl-tg__body-cell--striped]': 'striped()',
  },
})
export class BdlStyledBodyCell {
  readonly gridColumn = input<string | null>(null);
  readonly gridRow = input<string | null>(null);
  readonly striped = input(false, { transform: booleanAttribute });
}

/* ── Grid SortableHeadCell ─────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-grid-sortable-head-cell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, BdlTriangleUp, BdlTriangleDown],
  // Pull in sortable label styles from table.component.scss
  styleUrl: '../table/table.component.scss',
  host: {
    role: 'columnheader',
    class: 'bdl-tg__head-cell',
    '[style.cursor]': 'fillClickTarget() && !disabled() ? "pointer" : null',
    '(click)': 'onHostClick()',
  },
  template: `
    <button
      class="bdl-t__sortable-label"
      [disabled]="disabled() || null"
      [attr.aria-label]="resolvedAriaLabel()"
      (click)="onButtonClick($event)"
    >
      @if (direction() === 'ASC') {
        <bdl-triangle-up [size]="16" [title]="'bdl.table.sortAsc' | translate" />
      } @else if (direction() === 'DESC') {
        <bdl-triangle-down [size]="16" [title]="'bdl.table.sortDesc' | translate" />
      }
      {{ title() }}
    </button>
    <ng-content />
  `,
})
export class BdlGridSortableHeadCell {
  readonly title = input<string>('');
  readonly direction = input<SortDirection>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly fillClickTarget = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string | null>(null);

  readonly onSort = output<void>();

  protected readonly resolvedAriaLabel = computed(() =>
    this.ariaLabel() ?? `sorts table by ${this.title()} column`
  );

  protected onButtonClick(e: MouseEvent): void {
    if (!this.fillClickTarget()) {
      e.stopPropagation();
      if (!this.disabled()) this.onSort.emit();
    }
  }

  protected onHostClick(): void {
    if (this.fillClickTarget() && !this.disabled()) this.onSort.emit();
  }
}
