import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  signal,
} from '@angular/core';
import { Panel } from '@epogram/bdl/accordion';
import { Button } from '@epogram/bdl/button';
import { Checkbox } from '@epogram/bdl/checkbox';
import {
  BdlSearch,
  BdlPlus,
  BdlDelete,
  BdlOverflowIcon,
  BdlArrowUp,
  BdlArrowDown,
} from '@epogram/bdl/icon';
import { BdlMenu } from '@epogram/bdl/menu';
import { Pagination } from '@epogram/bdl/pagination';
import { BdlPopover } from '@epogram/bdl/popover';
import {
  BdlTable,
  BdlStyledTable,
  BdlStyledHead,
  BdlStyledHeadCell,
  BdlStyledBody,
  BdlStyledRow,
  BdlStyledCell,
  BdlStyledAction,
  BdlSortableHeadCell,
  BdlTableFilter,
} from '@epogram/bdl/table';
import type { MenuItem } from '@epogram/bdl/menu';
import type { SortDirection } from '@epogram/bdl/table';

const DATA_20: Array<[string, number]> = [
  ['Marlyn', 10], ['Luther', 15], ['Kiera', 13], ['Edna', 20],
  ['Soraya', 18], ['Dorris', 32], ['Astrid', 26], ['Wendie', 17],
  ['Marna', 11], ['Malka', 14], ['Jospeh', 10], ['Roselee', 12],
  ['Justine', 35], ['Marlon', 30], ['Mellissa', 32], ['Fausto', 21],
  ['Alfredia', 22], ['Abel', 18], ['Winford', 19], ['Neil', 27],
];

/* ── Borderless ─────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-borderless',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledTable, BdlStyledHead, BdlStyledHeadCell, BdlStyledBody, BdlStyledRow, BdlStyledCell],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:500px;width:400px">
      <bdl-styled-table style="border:0">
        <bdl-styled-head>
          <bdl-styled-head-cell>Name</bdl-styled-head-cell>
          <bdl-styled-head-cell>Age</bdl-styled-head-cell>
        </bdl-styled-head>
        <bdl-styled-body>
          @for (row of data; track $index) {
            <bdl-styled-row>
              <bdl-styled-cell>{{ row[0] }}</bdl-styled-cell>
              <bdl-styled-cell>{{ row[1] }}</bdl-styled-cell>
            </bdl-styled-row>
          }
        </bdl-styled-body>
      </bdl-styled-table>
    </div>
  `,
})
export class TableBorderlessScenario {
  protected readonly data = DATA_20;
}

/* ── Cells ──────────────────────────────────────────────────────────────────── */

const CELLS_DATA: Array<[string, string, string, number, number]> = [
  ['Marlyn', 'Engineering', 'San Francisco', -100, 1234.5],
  ['Luther', 'Marketing', 'Seattle', 50, 2435.2],
  ['Kiera', 'Operations', 'Los Angeles', 40, 8348.1],
  ['Edna', 'Design', 'Atlanta', 700, 2893.4],
  ['Soraya', 'Finance', 'Denver', 99, 8787.3],
  ['Dorris', 'Legal', 'Dallas', -20, 6325.2],
  ['Astrid', 'Product', 'Tempe', 0, 7392.7],
  ['Wendie', 'Engineering', 'Pittsburgh', -15, 9283.1],
  ['Marna', 'Marketing', 'Indianapolis', -2, 7720.9],
  ['Malka', 'Operations', 'New Orleans', 30, 6273.3],
];

@Component({
  selector: 'bdl-s-table-cells',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledTable, BdlStyledHead, BdlStyledHeadCell, BdlStyledBody, BdlStyledRow, BdlStyledCell, BdlStyledAction, BdlSearch, BdlPlus, BdlDelete, BdlOverflowIcon, BdlArrowUp, BdlArrowDown, Panel],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:500px;width:900px">
      <bdl-styled-table>
        <bdl-styled-head>
          <bdl-styled-head-cell>Name</bdl-styled-head-cell>
          <bdl-styled-head-cell>Role / City</bdl-styled-head-cell>
          <bdl-styled-head-cell>Delta</bdl-styled-head-cell>
          <bdl-styled-head-cell>Amount</bdl-styled-head-cell>
          <bdl-styled-head-cell>Notes</bdl-styled-head-cell>
          <bdl-styled-head-cell>Actions</bdl-styled-head-cell>
        </bdl-styled-head>
        <bdl-styled-body>
          @for (row of data; track $index) {
            <bdl-styled-row>
              <bdl-styled-cell>{{ row[0] }}</bdl-styled-cell>
              <bdl-styled-cell style="flex-direction:column;align-items:flex-start;justify-content:center">
                <span style="font-size:12px;color:#545454">{{ row[2] }}</span>
                <span>{{ row[1] }}</span>
              </bdl-styled-cell>
              <bdl-styled-cell [style.color]="row[3] < 0 ? '#ae1900' : '#027a48'" [style.align-items]="'center'">
                @if (row[3] < 0) {
                  <bdl-arrow-down [size]="20" />
                } @else {
                  <bdl-arrow-up [size]="20" />
                }
                {{ row[3] }}%
              </bdl-styled-cell>
              <bdl-styled-cell style="align-items:center;font-size:16px;font-weight:500">
                {{ row[4] }}
              </bdl-styled-cell>
              <bdl-styled-cell style="padding:0">
                <bdl-panel [title]="'Details'" style="width:100%">Row {{ $index + 1 }} details</bdl-panel>
              </bdl-styled-cell>
              <bdl-styled-cell>
                <button bdlAction aria-label="Search"><bdl-search /></button>
                <button bdlAction aria-label="Add"><bdl-plus /></button>
                <button bdlAction aria-label="Delete"><bdl-delete /></button>
                <button bdlAction aria-label="More options"><bdl-overflow-icon /></button>
              </bdl-styled-cell>
            </bdl-styled-row>
          }
        </bdl-styled-body>
      </bdl-styled-table>
    </div>
  `,
})
export class TableCellsScenario {
  protected readonly data = CELLS_DATA;
}

/* ── Few rows ───────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-few-rows',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTable],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:400px;width:800px">
      <bdl-table [columns]="cols" [data]="rows" />
    </div>
  `,
})
export class TableFewRowsScenario {
  protected readonly cols = Array.from({ length: 3 }, () => 'Column Name');
  protected readonly rows = Array.from({ length: 4 }, () => Array.from({ length: 3 }, () => 'Cell Data'));
}

/* ── Filter ─────────────────────────────────────────────────────────────────── */

const FILTER_DATA = Array.from({ length: 100 }, (_, i) => [i, 'row title']);
const FILTER_FNS = Array.from({ length: 10 }, (_, i) => (row: unknown[]) => (row[0] as number) % (i + 1) === 0);

@Component({
  selector: 'bdl-s-table-filter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledTable, BdlStyledHead, BdlStyledHeadCell, BdlStyledBody, BdlStyledRow, BdlStyledCell, BdlTableFilter, Checkbox],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:500px">
      <bdl-styled-table>
        <bdl-styled-head>
          <bdl-styled-head-cell>
            Number
            <bdl-table-filter
              [active]="filters().length > 0"
              hasCloseButton
              (onReset)="filters.set([])"
              (onSelectAll)="filters.set(allIndexes)"
            >
              @for (fn of filterFns; track $index) {
                <label bdlCheckbox
                  [checked]="filters().includes($index)"
                  (checkedChange)="toggleFilter($index)"
                  style="margin-top:8px;margin-bottom:8px"
                >
                  Divisible by {{ $index + 1 }}
                </label>
              }
            </bdl-table-filter>
          </bdl-styled-head-cell>
          <bdl-styled-head-cell>Title</bdl-styled-head-cell>
        </bdl-styled-head>
        <bdl-styled-body>
          @for (row of filteredData(); track $index) {
            <bdl-styled-row>
              <bdl-styled-cell>{{ row[0] }}</bdl-styled-cell>
              <bdl-styled-cell>{{ row[1] }}</bdl-styled-cell>
            </bdl-styled-row>
          }
        </bdl-styled-body>
      </bdl-styled-table>
    </div>
  `,
})
export class TableFilterScenario {
  protected readonly filterFns = FILTER_FNS;
  protected readonly allIndexes = Array.from({ length: 10 }, (_, i) => i);
  protected readonly filters = signal<number[]>([]);

  protected readonly filteredData = computed(() => {
    const active = this.filters();
    if (!active.length) return FILTER_DATA;
    return active.reduce((data: unknown[][], idx) => data.filter(FILTER_FNS[idx]), FILTER_DATA as unknown[][]);
  });

  protected toggleFilter(index: number): void {
    this.filters.update((arr) =>
      arr.includes(index) ? arr.filter((i) => i !== index) : [...arr, index]
    );
  }
}

/* ── Pagination ─────────────────────────────────────────────────────────────── */

const PAGE_COLS = Array.from({ length: 5 }, () => 'Label');
const PAGE_DATA = Array.from({ length: 45 }, (_, i) => Array.from({ length: 5 }, () => `row: ${i + 1}`));
const ROW_LIMITS: MenuItem[] = Array.from({ length: 10 }, (_, i) => ({ label: String((i + 1) * 5) }));

@Component({
  selector: 'bdl-s-table-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTable, Pagination, Button, BdlPopover, BdlMenu],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="width:968px">
      <div style="display:flex;justify-content:space-between;padding:16px 0">
        <strong>Table Example</strong>
        <bdl-button>Action</bdl-button>
      </div>
      <div style="height:500px">
        <bdl-table [columns]="cols" [data]="window()" />
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 32px">
        <bdl-popover placement="bottom">
          <bdl-button kind="tertiary">{{ limit() }} Rows ▾</bdl-button>
          <div bdlPopoverContent>
            <bdl-menu [items]="rowLimits" (itemSelect)="setLimit(+$event.label!)" />
          </div>
        </bdl-popover>
        <bdl-pagination
          [numPages]="numPages()"
          [current]="page()"
          (currentChange)="setPage($event)"
        />
      </div>
    </div>
  `,
})
export class TablePaginationScenario {
  protected readonly cols = PAGE_COLS;
  protected readonly rowLimits = ROW_LIMITS;
  protected readonly page = signal(1);
  protected readonly limit = signal(12);

  protected readonly numPages = computed(() => Math.ceil(PAGE_DATA.length / this.limit()));

  protected readonly window = computed(() => {
    const min = (this.page() - 1) * this.limit();
    return PAGE_DATA.slice(min, min + this.limit());
  });

  protected setPage(next: number): void {
    if (next >= 1 && next <= this.numPages()) this.page.set(next);
  }

  protected setLimit(next: number): void {
    this.limit.set(next);
    const maxPage = this.numPages();
    if (this.page() > maxPage) this.page.set(maxPage);
  }
}

/* ── Scroll ─────────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTable],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:500px;max-width:1200px">
      <bdl-table [columns]="cols" [data]="rows" horizontalScrollWidth="2200px" />
    </div>
  `,
})
export class TableScrollScenario {
  protected readonly cols = Array.from({ length: 10 }, () => 'Column Name');
  protected readonly rows = Array.from({ length: 40 }, () => Array.from({ length: 10 }, () => 'Cell Data'));
}

/* ── Sortable ───────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-sortable',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledTable, BdlStyledHead, BdlStyledBody, BdlStyledRow, BdlStyledCell, BdlSortableHeadCell],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:500px;width:400px">
      <bdl-styled-table>
        <bdl-styled-head>
          <bdl-sortable-head-cell
            title="Name"
            [direction]="nameDir()"
            (onSort)="handleSort('name')"
          />
          <bdl-sortable-head-cell
            title="Age"
            [direction]="ageDir()"
            disabled
            (onSort)="handleSort('age')"
          />
        </bdl-styled-head>
        <bdl-styled-body>
          @for (row of sortedData(); track $index) {
            <bdl-styled-row>
              <bdl-styled-cell>{{ row[0] }}</bdl-styled-cell>
              <bdl-styled-cell>{{ row[1] }}</bdl-styled-cell>
            </bdl-styled-row>
          }
        </bdl-styled-body>
      </bdl-styled-table>
    </div>
  `,
})
export class TableSortableScenario {
  protected readonly nameDir = signal<SortDirection>(null);
  protected readonly ageDir = signal<SortDirection>(null);

  protected handleSort(col: 'name' | 'age'): void {
    const prev = col === 'name' ? this.nameDir() : this.ageDir();
    const next: SortDirection = prev === null ? 'ASC' : prev === 'ASC' ? 'DESC' : null;
    if (col === 'name') { this.nameDir.set(next); this.ageDir.set(null); }
    else { this.ageDir.set(next); this.nameDir.set(null); }
  }

  protected sortedData(): Array<[string, number]> {
    const nd = this.nameDir(), ad = this.ageDir();
    if (nd) {
      const s = [...DATA_20].sort((a, b) => a[0].localeCompare(b[0]));
      return nd === 'ASC' ? s : s.reverse();
    }
    if (ad) {
      const s = [...DATA_20].sort((a, b) => a[1] - b[1]);
      return ad === 'ASC' ? s : s.reverse();
    }
    return DATA_20;
  }
}

/* ── Sortable fill-click ────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-sortable-fill-click',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledTable, BdlStyledHead, BdlStyledBody, BdlStyledRow, BdlStyledCell, BdlSortableHeadCell],
  styleUrl: '../../../../../bdl/table/table.component.scss',
  template: `
    <div style="height:500px;width:400px">
      <bdl-styled-table>
        <bdl-styled-head>
          <bdl-sortable-head-cell
            title="Name"
            [direction]="nameDir()"
            fillClickTarget
            (onSort)="handleSort('name')"
          />
          <bdl-sortable-head-cell
            title="Age"
            [direction]="ageDir()"
            disabled
            fillClickTarget
            (onSort)="handleSort('age')"
          />
        </bdl-styled-head>
        <bdl-styled-body>
          @for (row of sortedData(); track $index) {
            <bdl-styled-row>
              <bdl-styled-cell tabindex="0">{{ row[0] }}</bdl-styled-cell>
              <bdl-styled-cell tabindex="0">{{ row[1] }}</bdl-styled-cell>
            </bdl-styled-row>
          }
        </bdl-styled-body>
      </bdl-styled-table>
    </div>
  `,
})
export class TableSortableFillClickScenario {
  protected readonly nameDir = signal<SortDirection>(null);
  protected readonly ageDir = signal<SortDirection>(null);

  protected handleSort(col: 'name' | 'age'): void {
    const prev = col === 'name' ? this.nameDir() : this.ageDir();
    const next: SortDirection = prev === null ? 'ASC' : prev === 'ASC' ? 'DESC' : null;
    if (col === 'name') { this.nameDir.set(next); this.ageDir.set(null); }
    else { this.ageDir.set(next); this.nameDir.set(null); }
  }

  protected sortedData(): Array<[string, number]> {
    const nd = this.nameDir(), ad = this.ageDir();
    if (nd) {
      const s = [...DATA_20].sort((a, b) => a[0].localeCompare(b[0]));
      return nd === 'ASC' ? s : s.reverse();
    }
    if (ad) {
      const s = [...DATA_20].sort((a, b) => a[1] - b[1]);
      return ad === 'ASC' ? s : s.reverse();
    }
    return DATA_20;
  }
}
