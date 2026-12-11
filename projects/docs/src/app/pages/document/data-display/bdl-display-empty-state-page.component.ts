import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-display-empty-state-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-display-empty-state-page.component.html',
  styleUrl: './bdl-display-empty-state-page.component.scss',
})
export class BdlDisplayEmptyStatePageComponent {}
