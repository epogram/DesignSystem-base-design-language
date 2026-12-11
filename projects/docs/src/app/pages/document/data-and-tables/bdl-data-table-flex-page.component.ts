import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-data-table-flex-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-data-table-flex-page.component.html',
  styleUrl: './bdl-data-table-flex-page.component.scss',
})
export class BdlDataTableFlexPageComponent {}
