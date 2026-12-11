import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-form-time-picker-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-form-time-picker-page.component.html',
  styleUrl: './bdl-form-time-picker-page.component.scss',
})
export class BdlFormTimePickerPageComponent {
  protected readonly padCols = ['Date/Day', 'Hrs', 'Mins', 'Period', 'Padding', 'Value'];
  protected readonly padRows = [
    ['Fri, Dec 25', '1', '00', '', 'Top', '418'],
    ['Sat Dec 26', '2', '05', '', 'Top', '342'],
    ['Sun Dec 27', '3', '10', '', 'Top', '266'],
    ['Mon Dec 28', '4', '15', '', 'Top', '190'],
    ['Tue Dec 29', '5', '20', '', 'Top', '114'],
    ['Wed Dec 31', '6', '25', 'AM', 'Top', '38'],
    ['Thu Jan 1', '7', '30', 'PM', 'Bottom', '38'],
    ['Fri Jan 2', '8', '35', '', 'Bottom', '114'],
    ['Sat Jan 3', '9', '40', '', 'Bottom', '190'],
    ['Sun Jan 4', '10', '45', '', 'Bottom', '266'],
    ['Mon Jan 5', '11', '50', '', 'Bottom', '342'],
    ['Tue Jan 6', '12', '55', '', 'Bottom', '418'],
  ];
}
