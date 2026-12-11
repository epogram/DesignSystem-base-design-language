import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  input,
  output,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { BdlTriangleUp, BdlTriangleDown } from '@epogram/bdl/icon';

export type Divider = 'horizontal' | 'vertical' | 'grid' | 'clean';
export type TableSize = 'compact' | 'default' | 'spacious';

const SIZE_PADDING: Record<TableSize, string> = {
  compact: 'var(--bdl-sizing-scale500, 12px)',
  default: 'var(--bdl-sizing-scale600, 16px)',
  spacious: 'var(--bdl-sizing-scale800, 28px)',
};

/* ── Styled primitives ─────────────────────────────────────────────────────── */

@Directive({
  selector: 'bdl-ts-root, [bdlTsRoot]',
  host: { 'data-baseweb': 'table-semantic', class: 'bdl-ts__root' },
})
export class BdlStyledRoot {}

@Directive({
  selector: 'table[bdlTsTable]',
  host: { class: 'bdl-ts__table' },
})
export class BdlStyledSemanticTable {}

@Directive({
  selector: 'thead[bdlTsThead]',
  host: { class: 'bdl-ts__thead' },
})
export class BdlStyledTHead {}

@Directive({
  selector: 'tr[bdlTsTheadRow]',
  host: { class: 'bdl-ts__thead-row' },
})
export class BdlStyledTHeadRow {}

@Directive({
  selector: 'th[bdlTsTh]',
  host: { class: 'bdl-ts__th', scope: 'col' },
})
export class BdlStyledTHeadCell {}

@Directive({
  selector: 'tbody[bdlTsTbody]',
  host: { class: 'bdl-ts__tbody' },
})
export class BdlStyledTBody {}

@Directive({
  selector: 'tr[bdlTsTbodyRow]',
  host: { class: 'bdl-ts__tbody-row' },
})
export class BdlStyledTBodyRow {}

@Directive({
  selector: 'td[bdlTsTd]',
  host: { class: 'bdl-ts__td' },
})
export class BdlStyledTBodyCell {}

/* ── TableBuilderColumn — column definition directive ──────────────────────── */

@Directive({ selector: 'bdl-builder-column' })
export class BdlTableBuilderColumn {
  readonly id = input<string>();
  readonly header = input<string>('');
  readonly numeric = input(false, { transform: booleanAttribute });
  readonly sortable = input(false, { transform: booleanAttribute });

  readonly cellTpl = contentChild(TemplateRef<{ $implicit: unknown }>);
}

/* ── SemanticTable — high-level <Table> equivalent ─────────────────────────── */

@Component({
  selector: 'bdl-semantic-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledRoot, BdlStyledSemanticTable, BdlStyledTHead, BdlStyledTHeadRow, BdlStyledTHeadCell, BdlStyledTBody, BdlStyledTBodyRow, BdlStyledTBodyCell],
  styleUrl: './table-semantic.component.scss',
  template: `
    <bdl-ts-root
      [class]="rootClass()"
      [attr.data-divider]="divider()"
    >
      <table bdlTsTable [style.min-width]="'100%'" [style.width]="horizontalScrollWidth() || null">
        <thead bdlTsThead>
          <tr bdlTsTheadRow>
            @for (col of columns(); track $index) {
              <th bdlTsTh [class]="thClass()" [style.padding]="cellPadding()">{{ col }}</th>
            }
          </tr>
        </thead>
        <tbody bdlTsTbody>
          @if (isLoading()) {
            <tr><td [attr.colspan]="columns().length" class="bdl-ts__msg">{{ loadingMessage() }}</td></tr>
          } @else if (isEmpty()) {
            <tr><td [attr.colspan]="columns().length" class="bdl-ts__msg">{{ emptyMessage() }}</td></tr>
          } @else {
            @for (row of data(); track rowIdx; let rowIdx = $index; let lastRow = $last) {
              <tr bdlTsTbodyRow>
                @for (cell of row; track $index) {
                  <td bdlTsTd
                    [class.bdl-ts__td--border-bottom]="!lastRow && hasHorizBorder()"
                    [style.padding]="cellPadding()"
                  >{{ cell }}</td>
                }
              </tr>
            }
          }
        </tbody>
      </table>
    </bdl-ts-root>
  `,
})
export class BdlSemanticTable {
  readonly columns = input<string[]>([]);
  readonly data = input<unknown[][]>([]);
  readonly divider = input<Divider | null>(null);
  readonly size = input<TableSize>('default');
  readonly horizontalScrollWidth = input<string | null>(null);
  readonly isLoading = input(false, { transform: booleanAttribute });
  readonly loadingMessage = input('Loading...');
  readonly emptyMessage = input<string | null>(null);

  protected readonly isEmpty = computed(() => !this.isLoading() && this.data().length === 0);

  protected readonly cellPadding = computed(() => SIZE_PADDING[this.size()]);

  protected readonly rootClass = computed(() => {
    const d = this.divider();
    if (d === 'grid' || d === 'vertical') return 'bdl-ts__root bdl-ts__root--bordered';
    if (d === 'horizontal') return 'bdl-ts__root bdl-ts__root--border-bottom';
    return 'bdl-ts__root';
  });

  protected readonly thClass = computed(() => {
    const d = this.divider();
    return d === 'clean' ? 'bdl-ts__th bdl-ts__th--clean' : 'bdl-ts__th';
  });

  protected hasHorizBorder(): boolean {
    const d = this.divider();
    return d == null || d === 'horizontal' || d === 'grid';
  }
}

/* ── TableBuilder ───────────────────────────────────────────────────────────── */

@Component({
  selector: 'bdl-table-builder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NgTemplateOutlet, BdlTriangleUp, BdlTriangleDown],
  styleUrl: './table-semantic.component.scss',
  template: `
    <ng-content />
    <div
      data-baseweb="table-builder-semantic"
      class="bdl-ts__root"
      [class.bdl-ts__root--bordered]="divider() === 'grid' || divider() === 'vertical'"
      [class.bdl-ts__root--border-bottom]="divider() === 'horizontal'"
    >
      <table class="bdl-ts__table" [style.min-width]="'100%'" [style.width]="horizontalScrollWidth() || null">
        <thead class="bdl-ts__thead">
          <tr class="bdl-ts__thead-row">
            @for (col of cols(); track $index) {
              @if (col.sortable()) {
                <th
                  class="bdl-ts__th bdl-ts__th--sortable"
                  scope="col"
                  role="button"
                  tabindex="0"
                  [class.bdl-ts__th--clean]="divider() === 'clean'"
                  [style.padding]="cellPadding()"
                  [style.text-align]="col.numeric() ? 'right' : null"
                  [attr.aria-label]="(col.header() || col.id()) + ', ' + sortLabel(col.id())"
                  (click)="handleSort(col.id())"
                  (keydown.enter)="handleSort(col.id())"
                  (keydown.space)="handleSort(col.id())"
                >
                  <span style="position:relative;display:inline-block;padding-right:20px">
                    {{ col.header() }}
                    <span class="bdl-ts__sort-icon">
                      @if (sortColumn() === col.id() && sortOrder() === 'ASC') {
                        <bdl-triangle-up [size]="16" />
                      } @else if (sortColumn() === col.id() && sortOrder() === 'DESC') {
                        <bdl-triangle-down [size]="16" />
                      }
                    </span>
                  </span>
                </th>
              } @else {
                <th
                  class="bdl-ts__th"
                  scope="col"
                  [class.bdl-ts__th--clean]="divider() === 'clean'"
                  [style.padding]="cellPadding()"
                  [style.text-align]="col.numeric() ? 'right' : null"
                >{{ col.header() }}</th>
              }
            }
          </tr>
        </thead>
        <tbody class="bdl-ts__tbody">
          @if (isLoading()) {
            <tr><td [attr.colspan]="cols().length" class="bdl-ts__msg">{{ loadingMessage() }}</td></tr>
          } @else if (isEmptyState()) {
            <tr><td [attr.colspan]="cols().length" class="bdl-ts__msg">{{ emptyMessage() }}</td></tr>
          } @else {
            @for (row of data(); track rowIdx; let rowIdx = $index; let lastRow = $last) {
              <tr class="bdl-ts__tbody-row">
                @for (col of cols(); track $index) {
                  <td
                    class="bdl-ts__td"
                    [class.bdl-ts__td--border-bottom]="!lastRow && builderHorizBorder()"
                    [style.padding]="cellPadding()"
                    [style.text-align]="col.numeric() ? 'right' : null"
                    [style.vertical-align]="'top'"
                  >
                    @if (col.cellTpl()) {
                      <ng-container [ngTemplateOutlet]="col.cellTpl()!" [ngTemplateOutletContext]="{ $implicit: row, index: rowIdx }" />
                    }
                  </td>
                }
              </tr>
            }
          }
        </tbody>
      </table>
    </div>
  `,
})
export class BdlTableBuilder {
  readonly data = input<unknown[]>([]);
  readonly divider = input<Divider | null>(null);
  readonly size = input<TableSize>('default');
  readonly horizontalScrollWidth = input<string | null>(null);
  readonly sortColumn = input<string | null>(null);
  readonly sortOrder = input<'ASC' | 'DESC' | null>('ASC');
  readonly isLoading = input(false, { transform: booleanAttribute });
  readonly loadingMessage = input('Loading...');
  readonly emptyMessage = input<string | null>(null);

  readonly sort = output<string>();

  protected readonly cols = contentChildren(BdlTableBuilderColumn);

  protected readonly isEmptyState = computed(() => !this.isLoading() && this.data().length === 0);

  protected readonly cellPadding = computed(() => SIZE_PADDING[this.size()]);

  protected builderHorizBorder(): boolean {
    const d = this.divider();
    return d == null || d === 'horizontal' || d === 'grid';
  }

  protected sortLabel(colId: string | undefined): string {
    if (!colId) return 'not sorted';
    if (colId === this.sortColumn()) {
      return this.sortOrder() === 'ASC' ? 'ascending sorting' : 'descending sorting';
    }
    return 'not sorted';
  }

  protected handleSort(colId: string | undefined): void {
    if (colId) this.sort.emit(colId);
  }
}
