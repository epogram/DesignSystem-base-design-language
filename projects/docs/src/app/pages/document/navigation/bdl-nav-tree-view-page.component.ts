import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-nav-tree-view-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-nav-tree-view-page.component.html',
  styleUrl: './bdl-nav-tree-view-page.component.scss',
})
export class BdlNavTreeViewPageComponent {}
