import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-race-ethnicity-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-race-ethnicity-page.component.html',
  styleUrl: './bdl-pi-race-ethnicity-page.component.scss',
})
export class BdlPiRaceEthnicityPageComponent {}
