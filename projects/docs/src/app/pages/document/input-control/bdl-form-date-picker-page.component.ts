import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'bdl-form-date-picker-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink],
  templateUrl: './bdl-form-date-picker-page.component.html',
  styleUrl: './bdl-form-date-picker-page.component.scss',
})
export class BdlFormDatePickerPageComponent {}
