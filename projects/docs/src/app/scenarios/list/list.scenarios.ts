import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlCheck, BdlChevronRight, BdlSearch } from '@epogram/bdl/icon';
import {
  ArtworkSizeName,
  BdlListHeading,
  BdlListItem,
  BdlListItemLabel,
} from '@epogram/bdl/list';

/** Scenarios portadas de `src/list/__tests__/*.scenario.tsx`. */

type End = 'action' | 'checks' | 'chevron' | 'label' | 'labelDesc' | 'labelSublist' | null;
interface Item {
  art: boolean;
  size?: ArtworkSizeName;
  end: End;
  desc: boolean;
  sublist: boolean;
}

/** Um bloco = 4 colunas (sem artwork, SMALL/default, default/MEDIUM, LARGE). */
function block(end: End, desc: boolean, sublist: boolean): Item[] {
  if (sublist) {
    return [
      { art: false, end, desc, sublist: true },
      { art: true, end, desc, sublist: true },
      { art: true, size: 'MEDIUM', end, desc, sublist: true },
      { art: true, size: 'LARGE', end, desc, sublist: true },
    ];
  }
  return [
    { art: false, end, desc, sublist: false },
    { art: true, size: 'SMALL', end, desc, sublist: false },
    { art: true, end, desc, sublist: false },
    { art: true, size: 'LARGE', end, desc, sublist: false },
  ];
}

/** 52 itens (blocos A–M) compartilhados pela story `item` e `item-rtl`. */
function buildItems(): Item[] {
  return [
    ...block('action', false, false),
    ...block('checks', false, false),
    ...block('chevron', false, false),
    ...block('label', false, false),
    ...block(null, false, false),
    ...block('action', true, false),
    ...block('checks', true, false),
    ...block('chevron', true, false),
    ...block('labelDesc', true, false),
    ...block(null, true, false),
    ...block('chevron', false, true),
    ...block('labelSublist', false, true),
    ...block(null, false, true),
  ];
}

const GRID =
  'display:grid;grid-column-gap:36px;grid-row-gap:16px;grid-template-columns:repeat(4, 325px);padding:24px';

/* ── list-item.scenario.tsx ───────────────────────────────────────────────── */
@Component({
  selector: 'bdl-s-list-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListItem, BdlListItemLabel, Button, BdlCheck, BdlChevronRight, BdlSearch],
  template: `
    <div [style]="grid" role="list">
      @for (it of items; track $index) {
        <li
          bdlListItem
          [artwork]="it.art ? searchTpl : undefined"
          [artworkSize]="it.size"
          [sublist]="it.sublist"
          [endEnhancer]="
            it.end === 'action'
              ? actionTpl
              : it.end === 'checks'
                ? checksTpl
                : it.end === 'chevron'
                  ? chevronTpl
                  : it.end === 'label'
                    ? endLabelTpl
                    : it.end === 'labelDesc'
                      ? endLabelDescTpl
                      : it.end === 'labelSublist'
                        ? endLabelSublistTpl
                        : undefined
          "
        >
          @if (it.sublist) {
            <bdl-list-item-label sublist>Label</bdl-list-item-label>
          } @else if (it.desc) {
            <bdl-list-item-label description="description">Label</bdl-list-item-label>
          } @else {
            <bdl-list-item-label>Label</bdl-list-item-label>
          }
        </li>
      }

      <li bdlListItem [artwork]="checkArtTpl" [endEnhancer]="roundShapeTpl" shape="ROUND" rootBackground="var(--bdl-warning-200)">
        <bdl-list-item-label>Label</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="checkArtTpl" [endEnhancer]="defaultShapeTpl" rootBackground="var(--bdl-warning-200)">
        <bdl-list-item-label>Label</bdl-list-item-label>
      </li>
    </div>

    <ng-template #searchTpl let-size><bdl-search [size]="size" /></ng-template>
    <ng-template #checkArtTpl let-size><bdl-check [size]="size" /></ng-template>
    <ng-template #actionTpl>
      <bdl-button size="compact" kind="secondary" shape="pill">Action</bdl-button>
    </ng-template>
    <ng-template #checksTpl>
      <bdl-button shape="round" size="compact" kind="secondary"><bdl-check /></bdl-button>
      <div style="width:18px"></div>
      <bdl-button shape="round" size="compact" kind="secondary"><bdl-check /></bdl-button>
    </ng-template>
    <ng-template #chevronTpl><bdl-chevron-right /></ng-template>
    <ng-template #endLabelTpl><bdl-list-item-label>Label</bdl-list-item-label></ng-template>
    <ng-template #endLabelDescTpl>
      <bdl-list-item-label description="description">Label</bdl-list-item-label>
    </ng-template>
    <ng-template #endLabelSublistTpl><bdl-list-item-label sublist>Label</bdl-list-item-label></ng-template>
    <ng-template #roundShapeTpl><bdl-list-item-label>Round Shape</bdl-list-item-label></ng-template>
    <ng-template #defaultShapeTpl><bdl-list-item-label>Default Shape</bdl-list-item-label></ng-template>
  `,
})
export class ListItemScenario {
  protected readonly grid = GRID;
  protected readonly items = buildItems();
}

/* ── list-item-rtl.scenario.tsx (mesmos 52 itens, dir=rtl) ────────────────── */
@Component({
  selector: 'bdl-s-list-item-rtl',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListItem, BdlListItemLabel, Button, BdlCheck, BdlChevronRight, BdlSearch],
  template: `
    <div [style]="grid" role="list" dir="rtl">
      @for (it of items; track $index) {
        <li
          bdlListItem
          [artwork]="it.art ? searchTpl : undefined"
          [artworkSize]="it.size"
          [sublist]="it.sublist"
          [endEnhancer]="
            it.end === 'action'
              ? actionTpl
              : it.end === 'checks'
                ? checksTpl
                : it.end === 'chevron'
                  ? chevronTpl
                  : it.end === 'labelSublist'
                    ? endLabelSublistTpl
                    : undefined
          "
        >
          @if (it.sublist) {
            <bdl-list-item-label sublist>Label</bdl-list-item-label>
          } @else if (it.desc) {
            <bdl-list-item-label description="description">Label</bdl-list-item-label>
          } @else {
            <bdl-list-item-label>Label</bdl-list-item-label>
          }
        </li>
      }
    </div>

    <ng-template #searchTpl let-size><bdl-search [size]="size" /></ng-template>
    <ng-template #actionTpl>
      <bdl-button size="compact" kind="secondary" shape="pill">Action</bdl-button>
    </ng-template>
    <ng-template #checksTpl>
      <bdl-button shape="round" size="compact" kind="secondary"><bdl-check /></bdl-button>
      <div style="width:18px"></div>
      <bdl-button shape="round" size="compact" kind="secondary"><bdl-check /></bdl-button>
    </ng-template>
    <ng-template #chevronTpl><bdl-chevron-right /></ng-template>
    <ng-template #endLabelSublistTpl><bdl-list-item-label sublist>Label</bdl-list-item-label></ng-template>
  `,
})
export class ListItemRtlScenario {
  protected readonly grid = GRID;
  protected readonly items = buildItems();
}

/* ── list-item-artwork-sizes.scenario.tsx ─────────────────────────────────── */
@Component({
  selector: 'bdl-s-list-item-artwork-sizes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListItem, BdlListItemLabel, BdlSearch],
  template: `
    <div style="width:375px;padding:24px;background-color:lightgreen;box-sizing:content-box" role="list">
      <li bdlListItem><bdl-list-item-label>No Artwork</bdl-list-item-label></li>
      <li bdlListItem [artwork]="searchTpl" artworkSize="SMALL">
        <bdl-list-item-label>Small Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="searchTpl" artworkSize="MEDIUM">
        <bdl-list-item-label>Medium Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="searchTpl" artworkSize="LARGE">
        <bdl-list-item-label>Large Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="box64Tpl" [artworkSize]="64">
        <bdl-list-item-label>64px Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="box96Tpl" [artworkSize]="96">
        <bdl-list-item-label>96px Artwork</bdl-list-item-label>
      </li>
    </div>

    <ng-template #searchTpl let-size><bdl-search [size]="size" /></ng-template>
    <ng-template #box64Tpl>
      <div style="background-color:lightskyblue;width:64px;height:24px"></div>
    </ng-template>
    <ng-template #box96Tpl>
      <div style="background-color:lightskyblue;width:96px;height:24px"></div>
    </ng-template>
  `,
})
export class ListItemArtworkSizesScenario {}

/* ── list-item-artwork-min-width.scenario.tsx (idem, container 100px) ─────── */
@Component({
  selector: 'bdl-s-list-item-artwork-min-width',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListItem, BdlListItemLabel, BdlSearch],
  template: `
    <div style="width:100px;padding:24px;background-color:lightgreen;box-sizing:content-box" role="list">
      <li bdlListItem><bdl-list-item-label>No Artwork</bdl-list-item-label></li>
      <li bdlListItem [artwork]="searchTpl" artworkSize="SMALL">
        <bdl-list-item-label>Small Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="searchTpl" artworkSize="MEDIUM">
        <bdl-list-item-label>Medium Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="searchTpl" artworkSize="LARGE">
        <bdl-list-item-label>Large Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="box64Tpl" [artworkSize]="64">
        <bdl-list-item-label>64px Artwork</bdl-list-item-label>
      </li>
      <li bdlListItem [artwork]="box96Tpl" [artworkSize]="96">
        <bdl-list-item-label>96px Artwork</bdl-list-item-label>
      </li>
    </div>

    <ng-template #searchTpl let-size><bdl-search [size]="size" /></ng-template>
    <ng-template #box64Tpl>
      <div style="background-color:lightskyblue;width:64px;height:24px"></div>
    </ng-template>
    <ng-template #box96Tpl>
      <div style="background-color:lightskyblue;width:96px;height:24px"></div>
    </ng-template>
  `,
})
export class ListItemArtworkMinWidthScenario {}

/* ── list-item-overrides.scenario.tsx ─────────────────────────────────────── */
@Component({
  selector: 'bdl-s-list-item-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListItem, BdlListItemLabel],
  template: `
    <ul style="width:375px;padding:24px;background-color:lightskyblue;box-sizing:content-box">
      <li bdlListItem>
        <bdl-list-item-label>123</bdl-list-item-label>
        <bdl-list-item-label contentColor="var(--bdl-positive)">ABC</bdl-list-item-label>
      </li>
    </ul>
  `,
})
export class ListItemOverridesScenario {}

/* ── list-item-menu-adapter.scenario.tsx ──────────────────────────────────── */
@Component({
  selector: 'bdl-s-list-item-menu-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListItem, BdlListItemLabel, BdlChevronRight, BdlSearch],
  template: `
    <ul
      class="bdl-list-menu"
      style="height:300px;width:450px"
      role="listbox"
      aria-label="People"
      tabindex="0"
    >
      @for (i of ten; track $index) {
        <li bdlListItem menuItem role="option" [artwork]="searchTpl" artworkSize="LARGE" [endEnhancer]="chevronTpl">
          <bdl-list-item-label description="Senior Engineering Manager">Jane Smith</bdl-list-item-label>
        </li>
      }
    </ul>

    <ng-template #searchTpl let-size><bdl-search [size]="size" /></ng-template>
    <ng-template #chevronTpl><bdl-chevron-right /></ng-template>
  `,
})
export class ListItemMenuAdapterScenario {
  protected readonly ten = Array(10).fill(undefined);
}

/* ── list-heading.scenario.tsx (16 headings) ──────────────────────────────── */
@Component({
  selector: 'bdl-s-list-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlListHeading, Button],
  template: `
    <div
      style="display:grid;grid-column-gap:36px;grid-row-gap:28px;grid-template-columns:repeat(1, 325px);padding:24px"
    >
      <bdl-list-heading heading="Heading" />
      <bdl-list-heading heading="Heading" subHeading="Sub heading" />
      <bdl-list-heading heading="Heading" endEnhancer="Enhancer Text" endEnhancerDescription="Description" />
      <bdl-list-heading
        heading="Heading"
        subHeading="Sub heading"
        endEnhancer="Enhancer Text"
        endEnhancerDescription="Description"
      />

      <bdl-list-heading
        heading="Overflow 1 line content is too long"
        endEnhancer="Enhancer Text"
        endEnhancerDescription="Description"
      />
      <bdl-list-heading
        heading="Overflow 2 lines content is too long"
        endEnhancer="Enhancer Text"
        endEnhancerDescription="Description"
        [maxLines]="2"
      />
      <bdl-list-heading
        heading="Overflow 1 line content is too long"
        subHeading="Sub heading"
        endEnhancer="Enhancer Text"
        endEnhancerDescription="Description"
      />
      <bdl-list-heading
        heading="Overflow 2 lines content is too long shoo deee booo ooop"
        subHeading="Sub heading"
        endEnhancer="Enhancer Text"
        endEnhancerDescription="Description"
        [maxLines]="2"
      />
      <bdl-list-heading
        heading="Overflow 2 lines content is far too long basically a full paragraph"
        subHeading="Sub heading content is also too long ya da da da doop be doo"
        endEnhancer="Enhancer Text is also too longer doo bee doo bee doo da doo"
        endEnhancerDescription="Description is also way too long"
        [maxLines]="2"
      />

      <bdl-list-heading heading="Heading" subHeading="Sub heading" [endEnhancer]="btnTpl" />
      <bdl-list-heading
        heading="Overflow 2 lines content is too long"
        subHeading="Sub heading"
        [endEnhancer]="btnTpl"
        [maxLines]="2"
      />
      <bdl-list-heading
        heading="Overflow 2 lines content is too long"
        subHeading="Style overrides for endEnhancer"
        [endEnhancer]="btnTpl"
        [maxLines]="2"
        endEnhancerMinWidth="70px"
      />
      <bdl-list-heading
        heading="Heading"
        subHeading="Description not rendered"
        [endEnhancer]="btnTpl"
        endEnhancerDescription="Description"
      />

      <bdl-list-heading [heading]="spanHeadingTpl" [subHeading]="spanSubTpl" [endEnhancer]="btnTpl" />
      <bdl-list-heading [heading]="fnHeadingTpl" [subHeading]="fnSubTpl" />

      <bdl-list-heading
        heading="Short"
        subHeading="Short"
        endEnhancer="Very very very very loooooong way"
        endEnhancerDescription="Also Very very very long"
      />
    </div>

    <ng-template #btnTpl>
      <bdl-button size="compact" kind="secondary" shape="pill">Action</bdl-button>
    </ng-template>
    <ng-template #spanHeadingTpl><span>Heading in Span</span></ng-template>
    <ng-template #spanSubTpl><span>Sub heading in Span</span></ng-template>
    <ng-template #fnHeadingTpl><span>Heading component</span></ng-template>
    <ng-template #fnSubTpl><span>Sub heading component</span></ng-template>
  `,
})
export class ListHeadingScenario {}
