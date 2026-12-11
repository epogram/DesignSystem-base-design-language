import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlUpload } from '@epogram/bdl/icon';
import {
  BdlTag,
  BdlTagStart,
  TagKind,
  TagSize,
} from '@epogram/bdl/tag';

/** Scenarios portadas de `src/tag/__tests__/*.scenario.tsx`. */
const KINDS: TagKind[] = ['neutral', 'primary', 'accent', 'positive', 'negative', 'warning'];

// tag.scenario.tsx — por kind: secondary / primary / tertiary (hierarchy) / disabled
// (sem ✕) + closeable. O tertiary é adição nossa, não vem do baseui.
@Component({
  selector: 'bdl-s-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTag],
  template: `
    @for (k of kinds; track k) {
      <div style="display:flex;align-items:center;gap:20px;margin:4px 0">
        <div style="display:flex;gap:6px">
          <bdl-tag [kind]="k" [clickable]="true" [closeable]="false">Label</bdl-tag>
          <bdl-tag [kind]="k" [clickable]="true" hierarchy="primary" [closeable]="false">Label</bdl-tag>
          <bdl-tag [kind]="k" [clickable]="true" hierarchy="tertiary" [closeable]="false">Label</bdl-tag>
          <bdl-tag [kind]="k" [disabled]="true" [closeable]="false">Label</bdl-tag>
        </div>
        <div style="display:flex;gap:6px">
          <bdl-tag [kind]="k" [clickable]="true">Label</bdl-tag>
          <bdl-tag [kind]="k" [clickable]="true" hierarchy="primary">Label</bdl-tag>
          <bdl-tag [kind]="k" [disabled]="true">Label</bdl-tag>
        </div>
      </div>
    }
  `,
})
export class TagScenario {
  protected readonly kinds = KINDS;
}

// tag-size.scenario.tsx — small/medium/large × (sem ✕ / com ✕).
@Component({
  selector: 'bdl-s-tag-size',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTag],
  template: `
    <bdl-tag size="small" [closeable]="false">Label</bdl-tag>
    <bdl-tag size="small">Label</bdl-tag>
    <br />
    <bdl-tag size="medium" [closeable]="false">Label</bdl-tag>
    <bdl-tag size="medium">Label</bdl-tag>
    <br />
    <bdl-tag size="large" [closeable]="false">Label</bdl-tag>
    <bdl-tag size="large">Label</bdl-tag>
  `,
})
export class TagSizeScenario {}

// shape — rectangle (baseui) × pill, nos três tamanhos, com e sem ✕. Adição nossa: é a
// mesma tag, só a forma muda.
@Component({
  selector: 'bdl-s-tag-shape',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTag],
  template: `
    @for (size of sizes; track size) {
      <div style="display:flex;align-items:center;gap:12px;margin:6px 0">
        <bdl-tag [size]="size" [closeable]="false">rectangle</bdl-tag>
        <bdl-tag [size]="size">rectangle</bdl-tag>
        <bdl-tag [size]="size" shape="pill" [closeable]="false">pill</bdl-tag>
        <bdl-tag [size]="size" shape="pill">pill</bdl-tag>
        <bdl-tag [size]="size" shape="pill" kind="accent" hierarchy="primary">pill</bdl-tag>
      </div>
    }
  `,
})
export class TagShapeScenario {
  protected readonly sizes: TagSize[] = ['small', 'medium', 'large'];
}

// tag-start-enhancer.scenario.tsx — Upload no start, por size.
@Component({
  selector: 'bdl-s-tag-start-enhancer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTag, BdlTagStart, BdlUpload],
  template: `
    <bdl-tag size="small"><bdl-upload bdlTagStart [size]="14" />Label</bdl-tag>
    <br />
    <bdl-tag size="medium"><bdl-upload bdlTagStart [size]="16" />Label</bdl-tag>
    <br />
    <bdl-tag size="large"><bdl-upload bdlTagStart [size]="18" />Label</bdl-tag>
  `,
})
export class TagStartEnhancerScenario {}

// tag-overrides.scenario.tsx — override do ActionIcon (✕ default / Alert / ArrowLeft via tema).
@Component({
  selector: 'bdl-s-tag-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTag],
  template: `
    <h2>No override</h2>
    <bdl-tag size="small">Label</bdl-tag><br />
    <bdl-tag size="large">Label</bdl-tag>
    <h2>Overriding icon via the component</h2>
    <bdl-tag size="small" actionIcon="alert">Label</bdl-tag><br />
    <bdl-tag size="large" actionIcon="alert">Label</bdl-tag>
    <h2>Overriding icon via the theme</h2>
    <bdl-tag size="small" actionIcon="arrowLeft">Label</bdl-tag><br />
    <bdl-tag size="large" actionIcon="arrowLeft">Label</bdl-tag>
    <h2>Component takes precedent over the theme</h2>
    <bdl-tag size="small" actionIcon="alert">Label</bdl-tag><br />
    <bdl-tag size="large" actionIcon="alert">Label</bdl-tag>
  `,
})
export class TagOverridesScenario {}

// tag-long-text.scenario.tsx — texto longo (+ start enhancer).
@Component({
  selector: 'bdl-s-tag-long-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTag, BdlTagStart, BdlUpload],
  template: `
    <bdl-tag>Default Color with long text</bdl-tag>
    <br />
    <bdl-tag><bdl-upload bdlTagStart [size]="14" />Default Color with long text</bdl-tag>
  `,
})
export class TagLongTextScenario {}
