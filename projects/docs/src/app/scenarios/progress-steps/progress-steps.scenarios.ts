import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlProgressSteps, BdlStep, BdlNumberedStep } from '@epogram/bdl/progress-steps';
import { BdlTypography } from '@epogram/bdl/typography';

/** Scenarios portadas de `src/progress-steps/__tests__/*.scenario.tsx`. */

// progress-steps.scenario.tsx — 3 Steps (dot), current stateful (inicial 0).
@Component({
  selector: 'bdl-s-progress-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlProgressSteps, BdlStep, Button, BdlTypography],
  template: `<bdl-progress-steps [current]="current()">
    <li bdlStep title="Create Account">
      <div bdlTypo="ParagraphMedium">Here is some step content</div>
      <bdl-button (click)="current.set(1)">Next</bdl-button>
    </li>
    <li bdlStep title="Verify Payment">
      <div bdlTypo="ParagraphMedium">Here is some more content</div>
      <bdl-button (click)="current.set(0)">Previous</bdl-button>
      <bdl-button (click)="current.set(2)">Next</bdl-button>
    </li>
    <li bdlStep title="Add Payment Method">
      <div bdlTypo="ParagraphMedium">Here too!</div>
      <bdl-button (click)="current.set(1)">Previous</bdl-button>
    </li>
  </bdl-progress-steps>`,
})
export class ProgressStepsScenario {
  protected readonly current = signal(0);
}

// progress-steps-isActive.scenario.tsx — current=1, todos isActive (conteúdo sempre visível).
@Component({
  selector: 'bdl-s-progress-steps-is-active',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlProgressSteps, BdlStep, BdlTypography],
  template: `<bdl-progress-steps [current]="1">
    <li bdlStep title="Step 1" isActive><div bdlTypo="ParagraphLarge">Content should be visible, due to the isActive prop</div></li>
    <li bdlStep title="Step 2" isActive><div bdlTypo="ParagraphLarge">Content should be visible, due to the isActive prop</div></li>
    <li bdlStep title="Step 3" isActive><div bdlTypo="ParagraphLarge">Content should be visible, due to the isActive prop</div></li>
  </bdl-progress-steps>`,
})
export class ProgressStepsIsActiveScenario {}

// numbered-steps.scenario.tsx — 3 NumberedSteps, current stateful (inicial 0).
@Component({
  selector: 'bdl-s-numbered-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlProgressSteps, BdlNumberedStep, Button, BdlTypography],
  template: `<bdl-progress-steps [current]="current()">
    <li bdlNumberedStep title="Create Account">
      <div bdlTypo="ParagraphMedium">Here is some step content</div>
      <bdl-button (click)="current.set(1)">Next</bdl-button>
    </li>
    <li bdlNumberedStep title="Verify Payment">
      <div bdlTypo="ParagraphMedium">Here is some more content</div>
      <bdl-button (click)="current.set(0)">Previous</bdl-button>
      <bdl-button (click)="current.set(2)">Next</bdl-button>
    </li>
    <li bdlNumberedStep title="Add Payment Method">
      <div bdlTypo="ParagraphMedium">Here too!</div>
      <bdl-button (click)="current.set(1)">Previous</bdl-button>
    </li>
  </bdl-progress-steps>`,
})
export class NumberedStepsScenario {
  protected readonly current = signal(0);
}

// progress-steps-number.scenario.tsx — igual ao numbered-steps (class component no original).
@Component({
  selector: 'bdl-s-progress-steps-number',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlProgressSteps, BdlNumberedStep, Button, BdlTypography],
  template: `<bdl-progress-steps [current]="current()">
    <li bdlNumberedStep title="Create Account">
      <div bdlTypo="ParagraphMedium">Here is some step content</div>
      <bdl-button (click)="current.set(1)">Next</bdl-button>
    </li>
    <li bdlNumberedStep title="Verify Payment">
      <div bdlTypo="ParagraphMedium">Here is some more content</div>
      <bdl-button (click)="current.set(2)">Next</bdl-button>
    </li>
    <li bdlNumberedStep title="Add Payment Method">
      <div bdlTypo="ParagraphMedium">Here too!</div>
      <bdl-button (click)="current.set(1)">Previous</bdl-button>
    </li>
  </bdl-progress-steps>`,
})
export class ProgressStepsNumberScenario {
  protected readonly current = signal(0);
}

// numbered-steps-icon-overrides.scenario.tsx — reusa numbered-steps (overrides de ícone = API React).
@Component({
  selector: 'bdl-s-numbered-steps-icon-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NumberedStepsScenario],
  template: `<bdl-s-numbered-steps />`,
})
export class NumberedStepsIconOverridesScenario {}

// progress-step-overrides.scenario.tsx — 1 Step com override (aproximação).
@Component({
  selector: 'bdl-s-progress-step-overrides',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlProgressSteps, BdlStep, BdlTypography],
  template: `<bdl-progress-steps [current]="0">
    <li bdlStep title="Create Account"><div bdlTypo="ParagraphMedium">Here is some step content</div></li>
  </bdl-progress-steps>`,
})
export class ProgressStepOverridesScenario {}
