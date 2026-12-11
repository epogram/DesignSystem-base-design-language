import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-pi-voiceover-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-pi-voiceover-page.component.html',
  styleUrl: './bdl-pi-voiceover-page.component.scss',
})
export class BdlPiVoiceoverPageComponent {}
