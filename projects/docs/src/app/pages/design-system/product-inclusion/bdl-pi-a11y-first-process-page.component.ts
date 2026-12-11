import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-a11y-first-process-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-a11y-first-process-page.component.html',
  styleUrl: './bdl-pi-a11y-first-process-page.component.scss',
})
export class BdlPiA11yFirstProcessPageComponent {}
