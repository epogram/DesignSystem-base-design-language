import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-socioeconomic-status-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-socioeconomic-status-page.component.html',
  styleUrl: './bdl-pi-socioeconomic-status-page.component.scss',
})
export class BdlPiSocioeconomicStatusPageComponent {}
