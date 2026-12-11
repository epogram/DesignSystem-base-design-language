import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-map-annotations-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-map-annotations-page.component.html',
  styleUrl: './bdl-map-annotations-page.component.scss',
})
export class BdlMapAnnotationsPageComponent {}
