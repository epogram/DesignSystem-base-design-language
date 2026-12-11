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
import { OverlayModule } from '@angular/cdk/overlay';
import { Button } from '@epogram/bdl/button';
import { BdlTriangleUp, BdlTriangleDown, BdlFilterIcon } from '@epogram/bdl/icon';
import { TranslateModule } from '@ngx-translate/core';

export type SortDirection = 'ASC' | 'DESC' | null;

/* ── Styled primitives (directives on host elements) ───────────────────────── */

@Directive({
  selector: 'bdl-styled-table, [bdlStyledTable]',
  host: { 'data-baseweb': 'table-custom', role: 'grid', class: 'bdl-t__root' },
})
export class BdlStyledTable {}

@Directive({
  selector: 'bdl-styled-head, [bdlStyledHead]',
  host: { role: 'row', class: 'bdl-t__head' },
})
export class BdlStyledHead {}

@Directive({
  selector: 'bdl-styled-head-cell, [bdlStyledHeadCell]',
  host: { role: 'columnheader', class: 'bdl-t__head-cell' },
})
export class BdlStyledHeadCell {}

@Directive({
  selector: 'bdl-styled-body, [bdlStyledBody]',
  host: { role: 'rowgroup', class: 'bdl-t__body' },
})
export class BdlStyledBody {}

@Directive({
  selector: 'bdl-styled-row, [bdlStyledRow]',
  host: { role: 'row', class: 'bdl-t__row' },
})
export class BdlStyledRow {}

@Directive({
  selector: 'bdl-styled-cell, [bdlStyledCell]',
  host: { role: 'gridcell', class: 'bdl-t__cell' },
})
export class BdlStyledCell {}

@Directive({
  selector: 'button[bdlAction]',
  host: { class: 'bdl-t__action', type: 'button' },
})
export class BdlStyledAction {}

/* ── SortableHeadCell ──────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-sortable-head-cell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, BdlTriangleUp, BdlTriangleDown],
  styleUrl: './table.component.scss',
  host: {
    role: 'columnheader',
    class: 'bdl-t__head-cell',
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
export class BdlSortableHeadCell {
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

/* ── Filter ────────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-table-filter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [OverlayModule, Button, BdlFilterIcon],
  styleUrl: './table.component.scss',
  template: `
    <button
      #origin="cdkOverlayOrigin"
      cdkOverlayOrigin
      class="bdl-t__filter-btn"
      [class.bdl-t__filter-btn--active]="active()"
      [disabled]="disabled() || null"
      [attr.aria-expanded]="open()"
      [attr.aria-haspopup]="'dialog'"
      aria-label="Filter column"
      type="button"
      (click)="!disabled() && toggle()"
    >
      <bdl-filter-icon [size]="18" />
    </button>
    <ng-template
      cdkConnectedOverlay
      [cdkConnectedOverlayOrigin]="origin"
      [cdkConnectedOverlayOpen]="open()"
      [cdkConnectedOverlayPositions]="positions"
      [cdkConnectedOverlayHasBackdrop]="true"
      cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
      cdkConnectedOverlayPanelClass="bdl-root"
      (backdropClick)="close()"
      (overlayKeydown)="onKey($event)"
    >
      <div class="bdl-t__filter-panel" role="dialog" aria-label="Filter column">
        <div class="bdl-t__filter-heading">Filter Column</div>
        <div class="bdl-t__filter-content">
          <ng-content />
        </div>
        <div class="bdl-t__filter-footer">
          <bdl-button kind="tertiary" size="compact" (buttonClick)="onSelectAll.emit()">
            Select All
          </bdl-button>
          <bdl-button kind="tertiary" size="compact" (buttonClick)="onReset.emit()">
            Reset
          </bdl-button>
          @if (hasCloseButton()) {
            <bdl-button kind="tertiary" size="compact" (buttonClick)="close()">
              Close
            </bdl-button>
          }
        </div>
      </div>
    </ng-template>
  `,
})
export class BdlTableFilter {
  readonly active = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly hasCloseButton = input(false, { transform: booleanAttribute });

  readonly onReset = output<void>();
  readonly onSelectAll = output<void>();
  readonly onOpen = output<void>();
  readonly onClose = output<void>();

  protected readonly open = signal(false);

  protected readonly positions = [
    { originX: 'start' as const, originY: 'bottom' as const, overlayX: 'start' as const, overlayY: 'top' as const },
  ];

  protected toggle(): void {
    const next = !this.open();
    this.open.set(next);
    next ? this.onOpen.emit() : this.onClose.emit();
  }

  protected close(): void {
    if (this.open()) {
      this.open.set(false);
      this.onClose.emit();
    }
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.close();
  }
}

/* ── High-level Table ──────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledTable, BdlStyledHead, BdlStyledHeadCell, BdlStyledBody, BdlStyledRow, BdlStyledCell],
  styleUrl: './table.component.scss',
  template: `
    <bdl-styled-table
      data-baseweb="table"
      [attr.aria-colcount]="columns().length"
      [attr.aria-rowcount]="data().length"
    >
      <bdl-styled-head [style.width]="horizontalScrollWidth() || null">
        @for (col of columns(); track $index) {
          <bdl-styled-head-cell>{{ col }}</bdl-styled-head-cell>
        }
      </bdl-styled-head>
      <bdl-styled-body [style.width]="horizontalScrollWidth() || null">
        @for (row of data(); track $index) {
          <bdl-styled-row>
            @for (cell of row; track $index) {
              <bdl-styled-cell>{{ cell }}</bdl-styled-cell>
            }
          </bdl-styled-row>
        }
      </bdl-styled-body>
    </bdl-styled-table>
  `,
})
export class BdlTable {
  readonly columns = input<string[]>([]);
  readonly data = input<unknown[][]>([[]]);
  readonly horizontalScrollWidth = input<string | null>(null);
}
