import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-placeholder-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-placeholder-page.component.html',
  styleUrl: './bdl-display-placeholder-page.component.scss',
})
export class BdlDisplayPlaceholderPageComponent {}
