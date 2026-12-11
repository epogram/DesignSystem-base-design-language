import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BdlSemanticTable } from '@epogram/bdl/table-semantic';

@Component({
  selector: 'bdl-design-tokens-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, BdlSemanticTable],
  templateUrl: './bdl-design-tokens-page.component.html',
  styleUrl: './bdl-design-tokens-page.component.scss',
})
export class BdlDesignTokensPageComponent {
  protected readonly tokenTypeCols = ['Name', 'Definition'];
  protected readonly tokenTypeRows = [
    ['Color', 'Color values, including both named colors and hexadecimal values.'],
    ['Dimension', 'Numeric values with units, such as pixels or ems.'],
    ['Font family', 'Font families, such as "Uber Move".'],
    ['Font-weight', 'Font weights, such as "bold" or "normal".'],
    ['Duration', 'Time durations, such as "0.5s" or "2ms".'],
    ['Cubic Bezier', 'Easing functions with cubic Bezier curves.'],
    ['Number', 'Simple numeric values without units.'],
  ];

  protected readonly dataTypeCols = ['Data type', 'Description'];
  protected readonly dataTypeRows = [
    ['String', 'A sequence of characters that can represent text, such as font or color names.'],
    ['Number', 'A numerical value that can represent various design properties, such as size, spacing, or duration.'],
    ['Color', 'A value that represents a specific color, typically in hexadecimal or RGB format.'],
    ['Boolean', 'A value that is either true or false, and can be used to represent binary properties such as whether an element is visible or hidden.'],
    ['Object', 'A collection of key/value pairs, which can be used to represent more complex design properties, such as gradients or shadows.'],
    ['Array', 'A collection of values of the same data type, such as a list of font sizes or spacing values.'],
    ['Null', 'A special value that represents the absence of a value.'],
  ];

  protected readonly compositeTypeCols = ['Type', 'Definition'];
  protected readonly compositeTypeRows = [
    ['Stroke', 'Composite of an array of widths (dashArray) and a string to define the shape (lineCap) property.'],
    ['Border', 'Composite of a color token, width number, and style object (usually a stroke composite).'],
    ['Transition', 'Composite of duration, delay, and a timing array.'],
    ['Shadow', 'Composite of a color token, X and Y offsets, blur, and spread.'],
    ['Gradient', 'Composite of color tokens and a finite number of positions.'],
    ['Typography', 'Composite of a font family, size, weight, letter spacing, and line height.'],
  ];
}
