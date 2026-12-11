import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-culture-religion-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-culture-religion-page.component.html',
  styleUrl: './bdl-pi-culture-religion-page.component.scss',
})
export class BdlPiCultureReligionPageComponent {}
