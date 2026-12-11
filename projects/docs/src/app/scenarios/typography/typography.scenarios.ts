import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlTypography } from '@epogram/bdl/typography';

/** Scenarios portadas de `src/typography/__tests__/*.scenario.tsx`. */

const BODY =
  "Never in all their history have men been able truly to conceive of the world as one: a single sphere, a globe, having the qualities of a globe, a round earth in which all the directions eventually meet, in which there is no center because every point, or none, is center — an equal earth which all men occupy as equals. The airman's earth, if free men make it, will be truly round: a globe in practice, not in theory.";
const TEXT = 'We ignite opportunity by setting the world in motion.';

// typography-display.scenario.tsx — 4 Display sizes, mesmo texto.
@Component({
  selector: 'bdl-s-typo-display', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [BdlTypography],
  template: `<div>
    <div bdlTypo="DisplayLarge">${TEXT}</div>
    <div bdlTypo="DisplayMedium">${TEXT}</div>
    <div bdlTypo="DisplaySmall">${TEXT}</div>
    <div bdlTypo="DisplayXSmall">${TEXT}</div>
  </div>`,
})
export class DisplayScenario {}

// typography-heading.scenario.tsx — XSmall→XXLarge, prefixo do nome + texto. Tags h6→h1.
@Component({
  selector: 'bdl-s-typo-heading', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [BdlTypography],
  template: `
    <h6 bdlTypo="HeadingXSmall">HeadingXSmall - ${TEXT}</h6>
    <h5 bdlTypo="HeadingSmall">HeadingSmall - ${TEXT}</h5>
    <h4 bdlTypo="HeadingMedium">HeadingMedium - ${TEXT}</h4>
    <h3 bdlTypo="HeadingLarge">HeadingLarge - ${TEXT}</h3>
    <h2 bdlTypo="HeadingXLarge">HeadingXLarge - ${TEXT}</h2>
    <h1 bdlTypo="HeadingXXLarge">HeadingXXLarge - ${TEXT}</h1>
  `,
})
export class HeadingScenario {}

// typography-body.scenario.tsx — Labels (div) intercalados com Paragraphs (p, corpo longo).
@Component({
  selector: 'bdl-s-typo-body', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [BdlTypography],
  template: `
    <div bdlTypo="LabelMedium">LabelMedium</div>
    <p bdlTypo="ParagraphMedium">ParagraphMedium - ${BODY}</p>
    <div bdlTypo="LabelLarge">LabelLarge</div>
    <p bdlTypo="ParagraphLarge">ParagraphLarge - ${BODY}</p>
    <div bdlTypo="LabelXSmall">LabelXSmall</div>
    <p bdlTypo="ParagraphMedium">ParagraphMedium - ${BODY}</p>
    <p bdlTypo="ParagraphXSmall">ParagraphXSmall</p>
    <p bdlTypo="ParagraphLarge">ParagraphLarge - ${BODY}</p>
  `,
})
export class BodyScenario {}

// typography-mono.scenario.tsx — wrapper 800px; 2 linhas (paragraph/label, heading/display).
@Component({
  selector: 'bdl-s-typo-mono', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [BdlTypography],
  styles: `.bdl-s-mono > div > div > p:first-child { margin-block: 1em; }`,
  template: `<div class="bdl-s-mono" style="width:800px;color:var(--bdl-content-primary)">
    <div style="display:flex;justify-content:space-between">
      <div>
        <p>paragraph</p>
        <p bdlTypo="MonoParagraphXSmall">$123,000</p>
        <p bdlTypo="MonoParagraphSmall">$123,000</p>
        <p bdlTypo="MonoParagraphMedium">$123,000</p>
        <p bdlTypo="MonoParagraphLarge">$123,000</p>
      </div>
      <div>
        <p>label</p>
        <div bdlTypo="MonoLabelXSmall">$123,000</div>
        <div bdlTypo="MonoLabelSmall">$123,000</div>
        <div bdlTypo="MonoLabelMedium">$123,000</div>
        <div bdlTypo="MonoLabelLarge">$123,000</div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between">
      <div>
        <p>heading</p>
        <h6 bdlTypo="MonoHeadingXSmall">$123,000</h6>
        <h5 bdlTypo="MonoHeadingSmall">$123,000</h5>
        <h4 bdlTypo="MonoHeadingMedium">$123,000</h4>
        <h3 bdlTypo="MonoHeadingLarge">$123,000</h3>
        <h2 bdlTypo="MonoHeadingXLarge">$123,000</h2>
        <h1 bdlTypo="MonoHeadingXXLarge">$123,000</h1>
      </div>
      <div>
        <p>display</p>
        <div bdlTypo="MonoDisplayXSmall">$123,000</div>
        <div bdlTypo="MonoDisplaySmall">$123,000</div>
        <div bdlTypo="MonoDisplayMedium">$123,000</div>
        <div bdlTypo="MonoDisplayLarge">$123,000</div>
      </div>
    </div>
  </div>`,
})
export class MonoScenario {}

// typography-mono-styletron.scenario.tsx — mesmo resultado do Mono, porém montado pelo
// spread cru de `theme.typography.*` (sem o componente Block) → elementos SEM `data-baseweb`.
// Aqui aplicamos os tokens via `font` inline e restauramos as margens UA por tag (styles).
@Component({
  selector: 'bdl-s-typo-mono-styletron', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [],
  styles: `
    .bdl-s-mono-st h1 { margin-block: 0.67em; } .bdl-s-mono-st h2 { margin-block: 0.83em; }
    .bdl-s-mono-st h3 { margin-block: 1em; } .bdl-s-mono-st h4 { margin-block: 1.33em; }
    .bdl-s-mono-st h5 { margin-block: 1.67em; } .bdl-s-mono-st h6 { margin-block: 2.33em; }
    .bdl-s-mono-st p { margin-block: 1em; }
  `,
  template: `<div class="bdl-s-mono-st" style="width:800px;color:var(--bdl-content-primary)">
    <div style="display:flex;justify-content:space-between">
      <div>
        <p>paragraph</p>
        <p style="font:var(--bdl-font-MonoParagraphXSmall)">$123,000</p>
        <p style="font:var(--bdl-font-MonoParagraphSmall)">$123,000</p>
        <p style="font:var(--bdl-font-MonoParagraphMedium)">$123,000</p>
        <p style="font:var(--bdl-font-MonoParagraphLarge)">$123,000</p>
      </div>
      <div>
        <p>label</p>
        <div style="font:var(--bdl-font-MonoLabelXSmall)">$123,000</div>
        <div style="font:var(--bdl-font-MonoLabelSmall)">$123,000</div>
        <div style="font:var(--bdl-font-MonoLabelMedium)">$123,000</div>
        <div style="font:var(--bdl-font-MonoLabelLarge)">$123,000</div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between">
      <div>
        <p>heading</p>
        <h6 style="font:var(--bdl-font-MonoHeadingXSmall)">$123,000</h6>
        <h5 style="font:var(--bdl-font-MonoHeadingSmall)">$123,000</h5>
        <h4 style="font:var(--bdl-font-MonoHeadingMedium)">$123,000</h4>
        <h3 style="font:var(--bdl-font-MonoHeadingLarge)">$123,000</h3>
        <h2 style="font:var(--bdl-font-MonoHeadingXLarge)">$123,000</h2>
        <h1 style="font:var(--bdl-font-MonoHeadingXXLarge)">$123,000</h1>
      </div>
      <div>
        <p>display</p>
        <div style="font:var(--bdl-font-MonoDisplayXSmall)">$123,000</div>
        <div style="font:var(--bdl-font-MonoDisplaySmall)">$123,000</div>
        <div style="font:var(--bdl-font-MonoDisplayMedium)">$123,000</div>
        <div style="font:var(--bdl-font-MonoDisplayLarge)">$123,000</div>
      </div>
    </div>
  </div>`,
})
export class MonoStyletronScenario {}

// typography-overrides.scenario.tsx — DisplayLarge com override de cor (azul).
@Component({
  selector: 'bdl-s-typo-overrides', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, imports: [BdlTypography],
  template: `<div>
    <div bdlTypo="DisplayLarge" colorOverride="blue">${TEXT}</div>
  </div>`,
})
export class OverridesScenario {}
