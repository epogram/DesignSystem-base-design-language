import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-writing-for-users-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-writing-for-users-page.component.html',
  styleUrl: './bdl-writing-for-users-page.component.scss',
})
export class BdlWritingForUsersPageComponent {}
