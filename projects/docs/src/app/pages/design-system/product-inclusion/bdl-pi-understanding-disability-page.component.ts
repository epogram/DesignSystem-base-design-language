import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-understanding-disability-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-understanding-disability-page.component.html',
  styleUrl: './bdl-pi-understanding-disability-page.component.scss',
})
export class BdlPiUnderstandingDisabilityPageComponent {}
