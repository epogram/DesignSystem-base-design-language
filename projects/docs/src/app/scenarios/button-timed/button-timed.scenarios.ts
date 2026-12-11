import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Button } from '@epogram/bdl/button';
import { BdlButtonTimed } from '@epogram/bdl/button-timed';

@Component({
  selector: 'bdl-bt-scenario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BdlButtonTimed, Button],
  template: `
    <div>
      <bdl-button kind="secondary" (buttonClick)="paused.set(!paused())">
        {{ paused() ? 'Run' : 'Pause' }}
      </bdl-button>

      <div>
        <bdl-button-timed [initialTime]="2" [paused]="paused()" (buttonTimedClick)="finished1.set(true)">
          Countdown
        </bdl-button-timed>
        @if (finished1()) { <span style="margin-left:20px;color:red">Time!</span> }
      </div>

      <div>
        <bdl-button-timed [initialTime]="10" [paused]="paused()" (buttonTimedClick)="finished2.set(true)">
          Countdown
        </bdl-button-timed>
        @if (finished2()) { <span style="margin-left:20px;color:blue">Time!</span> }
      </div>

      <div>
        <bdl-button-timed [initialTime]="30" [paused]="paused()" (buttonTimedClick)="finished3.set(true)">
          Countdown
        </bdl-button-timed>
        @if (finished3()) { <span style="margin-left:20px;color:gold">Time!</span> }
      </div>

      <div>
        <bdl-button-timed [initialTime]="75" [paused]="paused()" (buttonTimedClick)="finished4.set(true)">
          Countdown
        </bdl-button-timed>
        @if (finished4()) { <span style="margin-left:20px;color:green">Time!</span> }
      </div>
    </div>
  `,
})
export class ButtonTimedScenario {
  paused = signal(true);
  finished1 = signal(false);
  finished2 = signal(false);
  finished3 = signal(false);
  finished4 = signal(false);
}
