import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BdlTextarea } from '@epogram/bdl/textarea';

// textarea.scenario.tsx — StatefulTextarea valor inicial + placeholder.
@Component({
  selector: 'bdl-s-textarea',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTextarea],
  template: `<bdl-textarea value="initial value" placeholder="Uncontrolled textarea" />`,
})
export class TextareaScenario {}

// textarea-resize.scenario.tsx — resize="both".
@Component({
  selector: 'bdl-s-textarea-resize',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlTextarea],
  template: `<bdl-textarea value="initial value" placeholder="Uncontrolled textarea" resize="both" />`,
})
export class TextareaResizeScenario {}
