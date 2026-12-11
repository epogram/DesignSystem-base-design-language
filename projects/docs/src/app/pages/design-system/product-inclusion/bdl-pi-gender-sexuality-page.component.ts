import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-gender-sexuality-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-gender-sexuality-page.component.html',
  styleUrl: './bdl-pi-gender-sexuality-page.component.scss',
})
export class BdlPiGenderSexualityPageComponent {}
