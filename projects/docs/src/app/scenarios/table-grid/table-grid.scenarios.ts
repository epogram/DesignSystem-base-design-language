import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  signal,
} from '@angular/core';
import {
  BdlStyledGridTable,
  BdlStyledGridHeadCell,
  BdlStyledBodyCell,
  BdlGridSortableHeadCell,
} from '@epogram/bdl/table-grid';
import type { SortDirection } from '@epogram/bdl/table';

/* ── table-grid (main) ──────────────────────────────────────────────────────── */

const GRID_DATA = Array.from({ length: 100 }, () => [
  `As we find ourselves caught between unraveling old realities and emerging weird ones, Worlding — creating art, games, institutions, religions, or life itself: live to world and world to live.`,
  'Cell two', 'Cell three', 'Cell four', 'Cell five', 'Cell six',
]);

@Component({
  selector: 'bdl-s-table-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledGridTable, BdlStyledGridHeadCell, BdlStyledBodyCell],
  styleUrl: '../../../../../bdl/table-grid/table-grid.component.scss',
  template: `
    <div style="height:750px;width:900px">
      <bdl-styled-grid-table
        tabindex="0"
        gridTemplateColumns="minmax(400px,max-content) 200px 200px 200px 200px 200px"
      >
        <bdl-styled-grid-head-cell [attr.aria-colindex]="1">Column 1</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell [attr.aria-colindex]="2">Column 2</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell [attr.aria-colindex]="3">Column 3</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell [attr.aria-colindex]="4">Column 4</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell [attr.aria-colindex]="5">Column 5</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell [attr.aria-colindex]="6">Column 6</bdl-styled-grid-head-cell>
        @for (row of data; track $index) {
          <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="1">{{ row[0] }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="2">{{ row[1] }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="3">{{ row[2] }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="4">{{ row[3] }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="5">{{ row[4] }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="6">{{ row[5] }}</bdl-styled-body-cell>
        }
      </bdl-styled-grid-table>
    </div>
  `,
})
export class TableGridScenario {
  protected readonly data = GRID_DATA;
}

/* ── table-grid-jobs ────────────────────────────────────────────────────────── */

type JobStatus = 'running' | 'passed' | 'failed';
interface JobRow { name: string; status: JobStatus; date: string; commit: string; tasks: Array<{name: string; status: JobStatus; date: string; description: string}> }

const STATUS_COLOR: Record<JobStatus, string> = { running: '#276ef1', passed: '#027a48', failed: '#ae1900' };

const JOBS: JobRow[] = Array.from({ length: 3 }, (_, i) => ({
  name: `Baseui Github CI Job ${i + 1}`,
  status: (['running', 'passed', 'failed'] as JobStatus[])[i % 3],
  date: '2019-07-22',
  commit: 'feat(side-navigation): improve item rendering performance',
  tasks: [
    { name: 'buildkite/baseui', status: 'running', date: '2019-07-22', description: 'Build #7728 in progress' },
    { name: 'buildkite/baseui/eslint', status: 'passed', date: '2019-07-22', description: 'Passed (1 minute, 34 seconds)' },
    { name: 'buildkite/baseui/flowtype', status: 'passed', date: '2019-07-22', description: 'Passed (1 minute, 33 seconds)' },
  ],
}));

@Component({
  selector: 'bdl-s-table-grid-jobs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledGridTable, BdlStyledGridHeadCell, BdlStyledBodyCell],
  styleUrl: '../../../../../bdl/table-grid/table-grid.component.scss',
  template: `
    <div style="height:600px;width:1000px">
      <bdl-styled-grid-table
        tabindex="0"
        gridTemplateColumns="2fr 1fr 1fr 1fr 3fr"
      >
        <bdl-styled-grid-head-cell>Job</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Status</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Date</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Commit</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Task</bdl-styled-grid-head-cell>
        @for (job of jobs; track $index) {
          <bdl-styled-body-cell [gridRow]="'span ' + job.tasks.length">{{ job.name }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [gridRow]="'span ' + job.tasks.length" [style.color]="statusColor(job.status)">{{ job.status }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [gridRow]="'span ' + job.tasks.length">{{ job.date }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [gridRow]="'span ' + job.tasks.length">{{ job.commit }}</bdl-styled-body-cell>
          @for (task of job.tasks; track $index) {
            <bdl-styled-body-cell [striped]="$index % 2 === 0">
              <span [style.color]="statusColor(task.status)">●</span>
              {{ task.name }}
              <br />
              <small style="color:#545454">{{ task.description }}</small>
            </bdl-styled-body-cell>
          }
        }
      </bdl-styled-grid-table>
    </div>
  `,
})
export class TableGridJobsScenario {
  protected readonly jobs = JOBS;
  protected statusColor(status: JobStatus): string { return STATUS_COLOR[status]; }
}

/* ── table-grid-records ─────────────────────────────────────────────────────── */

type RecordEvent = [string, string];
interface RecordRow { title: string; link: string; summary: string; type: string; author: string; events: RecordEvent[] }

const RECORD: RecordRow = {
  title: 'feat(docs-site): theme editor POC',
  link: 'https://github.com/uber/baseweb/pull/1296',
  summary: `integrates an inline theme editor for the base web documentation site user can edit a theme and see update applied to site globally`,
  type: 'feature',
  author: 'jh3y',
  events: [
    ['2019-07-22', 'jh3y added a commit'],
    ['2019-07-22', 'chasestarr left a comment'],
    ['2019-07-22', 'jh3y left a comment'],
    ['2019-07-22', 'chasestarr left a comment'],
    ['2019-07-22', 'chasestarr left a comment'],
    ['2019-07-22', 'jh3y added a commit'],
    ['2019-07-22', 'jh3y added a commit'],
    ['2019-07-22', 'jh3y marked this pull request as ready'],
  ],
};

const RECORDS: RecordRow[] = [RECORD, RECORD, RECORD, RECORD, RECORD, RECORD, RECORD];

@Component({
  selector: 'bdl-s-table-grid-records',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledGridTable, BdlStyledGridHeadCell, BdlStyledBodyCell],
  styleUrl: '../../../../../bdl/table-grid/table-grid.component.scss',
  template: `
    <div style="height:600px">
      <bdl-styled-grid-table
        tabindex="0"
        gridTemplateColumns="auto minmax(auto,500px) repeat(4,auto)"
      >
        <bdl-styled-grid-head-cell>Name</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Summary</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Release Type</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Author</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Date</bdl-styled-grid-head-cell>
        <bdl-styled-grid-head-cell>Event</bdl-styled-grid-head-cell>
        @for (row of records; track $index) {
          <bdl-styled-body-cell [gridRow]="'span ' + row.events.length">
            <a [href]="row.link" style="color:#276ef1">{{ row.title }}</a>
          </bdl-styled-body-cell>
          <bdl-styled-body-cell [gridRow]="'span ' + row.events.length">{{ row.summary }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [gridRow]="'span ' + row.events.length">{{ row.type }}</bdl-styled-body-cell>
          <bdl-styled-body-cell [gridRow]="'span ' + row.events.length">{{ row.author }}</bdl-styled-body-cell>
          @for (ev of row.events; track $index) {
            <bdl-styled-body-cell [striped]="$index % 2 === 0">{{ ev[0] }}</bdl-styled-body-cell>
            <bdl-styled-body-cell [striped]="$index % 2 === 0">{{ ev[1] }}</bdl-styled-body-cell>
          }
        }
      </bdl-styled-grid-table>
    </div>
  `,
})
export class TableGridRecordsScenario {
  protected readonly records = RECORDS;
}

/* ── table-grid-sortable ────────────────────────────────────────────────────── */

const SORT_DATA: Array<[string, number]> = [
  ['Marlyn', 10], ['Luther', 15], ['Kiera', 13], ['Edna', 20],
  ['Soraya', 18], ['Dorris', 32], ['Astrid', 26], ['Wendie', 17],
  ['Marna', 11], ['Malka', 14], ['Jospeh', 10], ['Roselee', 12],
  ['Justine', 35], ['Marlon', 30], ['Mellissa', 32], ['Fausto', 21],
  ['Alfredia', 22], ['Abel', 18], ['Winford', 19], ['Neil', 27],
];

@Component({
  selector: 'bdl-s-table-grid-sortable',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlStyledGridTable, BdlStyledBodyCell, BdlGridSortableHeadCell],
  styleUrl: '../../../../../bdl/table-grid/table-grid.component.scss',
  template: `
    <bdl-styled-grid-table tabindex="0" gridTemplateColumns="repeat(2,1fr)">
      <bdl-grid-sortable-head-cell
        title="Name"
        [direction]="nameDir()"
        (onSort)="handleSort('name')"
      />
      <bdl-grid-sortable-head-cell
        title="Age"
        [direction]="ageDir()"
        disabled
        (onSort)="handleSort('age')"
      />
      @for (row of sortedData(); track $index) {
        <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="1">{{ row[0] }}</bdl-styled-body-cell>
        <bdl-styled-body-cell [attr.aria-rowindex]="$index + 2" [attr.aria-colindex]="2">{{ row[1] }}</bdl-styled-body-cell>
      }
    </bdl-styled-grid-table>
  `,
})
export class TableGridSortableScenario {
  protected readonly nameDir = signal<SortDirection>(null);
  protected readonly ageDir = signal<SortDirection>(null);

  protected handleSort(col: 'name' | 'age'): void {
    const prev = col === 'name' ? this.nameDir() : this.ageDir();
    const next: SortDirection = prev === null ? 'ASC' : prev === 'ASC' ? 'DESC' : null;
    if (col === 'name') { this.nameDir.set(next); this.ageDir.set(null); }
    else { this.ageDir.set(next); this.nameDir.set(null); }
  }

  protected readonly sortedData = computed((): Array<[string, number]> => {
    const nd = this.nameDir(), ad = this.ageDir();
    if (nd) {
      const s = [...SORT_DATA].sort((a, b) => a[0].localeCompare(b[0]));
      return nd === 'ASC' ? s : s.reverse();
    }
    if (ad) {
      const s = [...SORT_DATA].sort((a, b) => a[1] - b[1]);
      return ad === 'ASC' ? s : s.reverse();
    }
    return SORT_DATA;
  });
}
