import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BdlBanner, BannerHierarchy, BannerKind } from '@epogram/bdl/banner';
import { BdlDeleteAlt, BdlDelete } from '@epogram/bdl/icon';

const variants: Array<[BannerHierarchy, BannerKind]> = [
  ['low', 'info'],
  ['low', 'negative'],
  ['low', 'positive'],
  ['low', 'warning'],
  ['high', 'info'],
  ['high', 'negative'],
  ['high', 'positive'],
  ['high', 'warning'],
];

// banner--banner
@Component({
  selector: 'bdl-banner-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlBanner, BdlDelete],
  template: `
    <div style="display:flex">
      <!-- Column 1: title + paragraph -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" title="Headline text">
            Paragraph text
          </bdl-banner>
        }
      </div>

      <!-- Column 2: no title, just paragraph -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]">
            Paragraph text
          </bdl-banner>
        }
      </div>

      <!-- Column 3: with trailing text action -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]"
            [action]="{ label: 'Label', onClick: noop }">
            Paragraph text
          </bdl-banner>
        }
        <bdl-banner [action]="{ label: 'Longer label text', onClick: noop }">Paragraph text</bdl-banner>
      </div>

      <!-- Column 4: with trailing icon action -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]"
            [action]="{ label: 'Label', icon: true, onClick: noop }">
            <bdl-delete bdlBannerActionIcon size="20" />
            Paragraph text
          </bdl-banner>
        }
      </div>
    </div>
  `,
})
export class BannerScenario {
  variants = variants;
  noop = () => {};
}

// banner--artwork
@Component({
  selector: 'bdl-banner-artwork-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlBanner, BdlDeleteAlt],
  template: `
    <div style="display:flex">
      <!-- artwork icon, no title -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" [artwork]="{ type: 'icon' }">
            <bdl-delete-alt bdlBannerArtwork size="32" />
            Paragraph text
          </bdl-banner>
        }
      </div>

      <!-- artwork icon, with title -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" title="Headline text" [artwork]="{ type: 'icon' }">
            <bdl-delete-alt bdlBannerArtwork size="32" />
            Paragraph text
          </bdl-banner>
        }
      </div>

      <!-- artwork badge, no title -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" [artwork]="{ type: 'badge' }">
            <bdl-delete-alt bdlBannerArtwork size="40" />
            Paragraph text
          </bdl-banner>
        }
      </div>

      <!-- artwork badge, with title -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" title="Headline text" [artwork]="{ type: 'badge' }">
            <bdl-delete-alt bdlBannerArtwork size="40" />
            Paragraph text
          </bdl-banner>
        }
      </div>
    </div>
  `,
})
export class BannerArtworkScenario {
  variants = variants;
}

// banner--action-below
@Component({
  selector: 'bdl-banner-action-below-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlBanner, BdlDeleteAlt],
  template: `
    <div style="display:flex">
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" title="Headline text"
            [action]="{ label: 'Label', position: 'below', onClick: noop }"
            [artwork]="{ type: 'icon' }">
            <bdl-delete-alt bdlBannerArtwork size="32" />
            Paragraph text
          </bdl-banner>
        }
      </div>
    </div>
  `,
})
export class BannerActionBelowScenario {
  variants = variants;
  noop = () => {};
}

// banner--nested
@Component({
  selector: 'bdl-banner-nested-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlBanner, BdlDelete],
  template: `
    <div style="display:flex">
      <!-- nested, title only -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" title="Headline text" [nested]="true">
            Paragraph text
          </bdl-banner>
        }
      </div>

      <!-- nested + icon action -->
      <div style="width:300px">
        @for (v of variants; track $index) {
          <bdl-banner [hierarchy]="v[0]" [kind]="v[1]" title="Headline text" [nested]="true"
            [action]="{ label: 'dismiss', icon: true, onClick: noop }">
            <bdl-delete bdlBannerActionIcon size="20" />
            Paragraph text
          </bdl-banner>
        }
      </div>
    </div>
  `,
})
export class BannerNestedScenario {
  variants = variants;
  noop = () => {};
}

// banner--overrides
@Component({
  selector: 'bdl-banner-overrides-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlBanner, BdlDeleteAlt, BdlDelete],
  template: `
    <div style="width:400px">
      <!-- icon action -->
      <bdl-banner title="Headline text" [artwork]="{ type: 'icon' }"
        [action]="{ label: 'Label', icon: true, onClick: noop }">
        <bdl-delete-alt bdlBannerArtwork size="32" />
        <bdl-delete bdlBannerActionIcon size="20" />
        Paragraph text
      </bdl-banner>

      <!-- trailing text action -->
      <bdl-banner title="Headline text" [artwork]="{ type: 'icon' }"
        [action]="{ label: 'Label', onClick: noop }">
        <bdl-delete-alt bdlBannerArtwork size="32" />
        Paragraph text
      </bdl-banner>

      <!-- below action -->
      <bdl-banner title="Headline text" [artwork]="{ type: 'icon' }"
        [action]="{ label: 'Label', position: 'below', onClick: noop }">
        <bdl-delete-alt bdlBannerArtwork size="32" />
        Paragraph text
      </bdl-banner>
    </div>
  `,
})
export class BannerOverridesScenario {
  noop = () => {};
}
