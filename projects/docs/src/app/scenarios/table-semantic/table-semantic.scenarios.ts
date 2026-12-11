import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  signal,
  computed,
} from '@angular/core';
import {
  BdlSemanticTable,
  BdlTableBuilder,
  BdlTableBuilderColumn,
  BdlStyledRoot,
  BdlStyledSemanticTable,
  BdlStyledTHeadRow,
  BdlStyledTHeadCell,
  BdlStyledTBodyRow,
  BdlStyledTBodyCell,
} from '@epogram/bdl/table-semantic';

const COLUMNS = ['Name', 'Age', 'Address'];
const DATA = [
  ['Sarah Brown', 31, '100 Broadway St., New York City, New York'],
  ['Jane Smith', 32, '100 Market St., San Francisco, California'],
  ['Joe Black', 33, '100 Macquarie St., Sydney, Australia'],
];

/* ── table-semantic ─────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-semantic',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlSemanticTable],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `<bdl-semantic-table [columns]="cols" [data]="rows" />`,
})
export class TableSemanticScenario {
  protected readonly cols = COLUMNS;
  protected readonly rows = DATA;
}

/* ── builder ────────────────────────────────────────────────────────────────── */

const BUILDER_DATA = [
  { foo: 10, bar: 'banana', url: 'https://example.com/b', selected: true },
  { foo: 1,  bar: 'carrot', url: 'https://example.com/c', selected: false },
  { foo: 2,  bar: 'apple',  url: 'https://example.com/a', selected: false },
  { foo: 10, bar: 'banana', url: 'https://example.com/b', selected: true },
  { foo: 1,  bar: 'carrot', url: 'https://example.com/c', selected: false },
  { foo: 2,  bar: 'apple',  url: 'https://example.com/a', selected: false },
];

@Component({
  selector: 'bdl-s-table-builder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTableBuilder, BdlTableBuilderColumn],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <bdl-table-builder [data]="sortedRows()" [sortColumn]="sortCol()" [sortOrder]="sortOrd()" (sort)="handleSort($event)">
      <bdl-builder-column id="bar" header="Produce" sortable>
        <ng-template let-row><a [href]="row.url">{{ row.bar }}</a></ng-template>
      </bdl-builder-column>
      <bdl-builder-column id="foo" header="Quantity" numeric sortable>
        <ng-template let-row>{{ row.foo }}</ng-template>
      </bdl-builder-column>
    </bdl-table-builder>
  `,
})
export class TableBuilderScenario {
  protected readonly rows = BUILDER_DATA;
  protected readonly sortCol = signal<string | null>('bar');
  protected readonly sortOrd = signal<'ASC' | 'DESC' | null>('ASC');

  protected readonly sortedRows = computed(() => {
    const col = this.sortCol();
    const ord = this.sortOrd();
    if (!col || !ord) return this.rows;
    return [...this.rows].sort((a, b) => {
      const av = (a as Record<string, unknown>)[col];
      const bv = (b as Record<string, unknown>)[col];
      const cmp = String(av) < String(bv) ? -1 : String(av) > String(bv) ? 1 : 0;
      return ord === 'ASC' ? cmp : -cmp;
    });
  });

  protected handleSort(col: string): void {
    if (this.sortCol() === col) {
      this.sortOrd.update((o) => (o === 'ASC' ? 'DESC' : o === 'DESC' ? null : 'ASC'));
    } else {
      this.sortCol.set(col);
      this.sortOrd.set('ASC');
    }
  }
}

/* ── builder-divider ────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-builder-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTableBuilder, BdlTableBuilderColumn],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <div style="padding:24px">
      @for (d of dividers; track d) {
        <p style="font-size:14px;font-weight:500;margin:16px 0 4px">{{ d }}</p>
        <bdl-table-builder [data]="rows" [divider]="d">
          <bdl-builder-column id="bar" header="Produce" sortable>
            <ng-template let-row><a [href]="row.url">{{ row.bar }}</a></ng-template>
          </bdl-builder-column>
          <bdl-builder-column id="foo" header="Quantity" numeric sortable>
            <ng-template let-row>{{ row.foo }}</ng-template>
          </bdl-builder-column>
        </bdl-table-builder>
      }
    </div>
  `,
})
export class TableBuilderDividerScenario {
  protected readonly rows = BUILDER_DATA.slice(0, 3);
  protected readonly dividers = ['horizontal', 'vertical', 'grid', 'clean'] as const;
}

/* ── builder-icon-overrides ─────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-builder-icon-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTableBuilder, BdlTableBuilderColumn],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <bdl-table-builder [data]="rows" [sortColumn]="'bar'" sortOrder="ASC">
      <bdl-builder-column id="bar" header="Produce" sortable>
        <ng-template let-row>{{ row.bar }}</ng-template>
      </bdl-builder-column>
      <bdl-builder-column header="Quantity" numeric>
        <ng-template let-row>{{ row.foo }}</ng-template>
      </bdl-builder-column>
    </bdl-table-builder>
  `,
})
export class TableBuilderIconOverridesScenario {
  protected readonly rows = BUILDER_DATA.slice(0, 3);
}

/* ── builder-size ────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-builder-size',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTableBuilder, BdlTableBuilderColumn],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <div style="padding:24px">
      @for (sz of sizes; track sz) {
        <p style="font-size:14px;font-weight:500;margin:16px 0 4px">{{ sz }}</p>
        <bdl-table-builder [data]="rows" [size]="sz">
          <bdl-builder-column id="bar" header="Produce" sortable>
            <ng-template let-row><a [href]="row.url">{{ row.bar }}</a></ng-template>
          </bdl-builder-column>
          <bdl-builder-column header="Quantity" numeric>
            <ng-template let-row>{{ row.foo }}</ng-template>
          </bdl-builder-column>
        </bdl-table-builder>
      }
    </div>
  `,
})
export class TableBuilderSizeScenario {
  protected readonly rows = BUILDER_DATA.slice(0, 3);
  protected readonly sizes = ['compact', 'default', 'spacious'] as const;
}

/* ── compose (raw primitives with rowSpan/colSpan) ──────────────────────────── */

@Component({
  selector: 'bdl-s-table-semantic-compose',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledRoot, BdlStyledSemanticTable, BdlStyledTHeadRow, BdlStyledTHeadCell, BdlStyledTBodyRow, BdlStyledTBodyCell],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <bdl-ts-root>
      <table bdlTsTable>
        <thead>
          <tr bdlTsTheadRow>
            <th bdlTsTh colspan="2">Parent</th>
            <th bdlTsTh colspan="2">Children</th>
          </tr>
        </thead>
        <tbody>
          <tr bdlTsTbodyRow>
            <td bdlTsTd rowspan="3">Sarah</td>
            <td bdlTsTd rowspan="3">Brown</td>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Sally</td>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Brown</td>
          </tr>
          <tr bdlTsTbodyRow>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Jimmy</td>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Brown</td>
          </tr>
          <tr bdlTsTbodyRow>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Joe</td>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Black</td>
          </tr>
          <tr bdlTsTbodyRow>
            <td bdlTsTd rowspan="2">Jane</td>
            <td bdlTsTd rowspan="2">Smith</td>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Molly</td>
            <td bdlTsTd class="bdl-ts__td--border-bottom">Smith</td>
          </tr>
          <tr bdlTsTbodyRow>
            <td bdlTsTd>Jesse</td>
            <td bdlTsTd>Brown</td>
          </tr>
        </tbody>
      </table>
    </bdl-ts-root>
  `,
})
export class TableSemanticComposeScenario {}

/* ── divider ────────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-semantic-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlSemanticTable],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <div style="padding:24px">
      @for (item of configs; track item.label) {
        <p style="font-size:14px;font-weight:500;margin:16px 0 4px">{{ item.label }}</p>
        <bdl-semantic-table [columns]="cols" [data]="rows" [divider]="item.divider" size="compact" />
      }
    </div>
  `,
})
export class TableSemanticDividerScenario {
  protected readonly cols = COLUMNS;
  protected readonly rows = DATA;
  protected readonly configs = [
    { label: 'horizontal / default', divider: 'horizontal' as const },
    { label: 'vertical', divider: 'vertical' as const },
    { label: 'grid', divider: 'grid' as const },
    { label: 'clean', divider: 'clean' as const },
  ];
}

/* ── size ───────────────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-semantic-size',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlSemanticTable],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <div style="padding:24px">
      @for (sz of sizes; track sz) {
        <p style="font-size:14px;font-weight:500;margin:16px 0 4px">{{ sz }}</p>
        <bdl-semantic-table [columns]="cols" [data]="rows" [size]="sz" />
      }
    </div>
  `,
})
export class TableSemanticSizeScenario {
  protected readonly cols = COLUMNS;
  protected readonly rows = DATA;
  protected readonly sizes = ['compact', 'default', 'spacious'] as const;
}

/* ── spacious-sort ──────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-s-table-semantic-spacious-sort',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTableBuilder, BdlTableBuilderColumn],
  styleUrl: '../../../../../bdl/table-semantic/table-semantic.component.scss',
  template: `
    <div style="padding:24px">
      <bdl-table-builder [data]="rows" sortColumn="bar" sortOrder="ASC" size="spacious">
        <bdl-builder-column id="bar" header="Produce" sortable>
          <ng-template let-row>{{ row[0] }}</ng-template>
        </bdl-builder-column>
        <bdl-builder-column header="Quantity" numeric>
          <ng-template let-row>{{ row[1] }}</ng-template>
        </bdl-builder-column>
      </bdl-table-builder>
    </div>
  `,
})
export class TableSemanticSpaciousSortScenario {
  protected readonly rows = DATA;
}
