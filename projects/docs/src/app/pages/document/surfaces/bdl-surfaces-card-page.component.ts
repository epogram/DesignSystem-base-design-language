import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-surfaces-card-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-surfaces-card-page.component.html',
  styleUrl: './bdl-surfaces-card-page.component.scss',
})
export class BdlSurfacesCardPageComponent {}
