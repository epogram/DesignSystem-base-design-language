import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
} from '@angular/core';
import { BdlCheck } from '@epogram/bdl/icon';

export type StepOrientation = 'horizontal' | 'vertical';

/**
 * ProgressSteps — clone de `baseui/progress-steps`. `<ol>` com `li[bdlStep]`/`li[bdlNumberedStep]`
 * filhos (projetados → `<ol><li>` semântico limpo); `current` (índice ativo) define completed
 * (index<current) / active (index===current). Orientação vertical (default). DI. Nenhum token novo.
 */
@Component({
  selector: 'bdl-progress-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './progress-steps.component.scss',
  template: `<ol class="bdl-ps" [class.bdl-ps--horizontal]="orientation() === 'horizontal'"><ng-content /></ol>`,
  host: { style: 'display:contents' },
})
export class BdlProgressSteps {
  readonly current = input<number>(0);
  readonly orientation = input<StepOrientation>('vertical');

  private readonly steps = contentChildren(BdlStep);
  private readonly numbered = contentChildren(BdlNumberedStep);
  readonly total = computed(() => this.steps().length + this.numbered().length);

  private idx = 0;
  register(): number {
    return this.idx++;
  }
}

/** Base comum: índice, estados derivados do `current`, orientação. */
@Directive()
abstract class StepBase {
  protected readonly group = inject(BdlProgressSteps);
  readonly title = input<string>('');
  readonly isActive = input<boolean | undefined, unknown>(undefined, {
    transform: (v) => (v === '' ? true : v == null ? undefined : booleanAttribute(v as boolean)),
  });
  readonly isCompleted = input<boolean | undefined, unknown>(undefined, {
    transform: (v) => (v === '' ? true : v == null ? undefined : booleanAttribute(v as boolean)),
  });
  readonly alwaysShowDescription = input(false, { transform: booleanAttribute });

  protected readonly index = this.group.register();
  protected readonly completed = computed(() => this.isCompleted() ?? this.index < this.group.current());
  protected readonly active = computed(() => this.isActive() ?? this.index === this.group.current());
  protected readonly isLast = computed(() => this.index === this.group.total() - 1);
  protected readonly horizontal = computed(() => this.group.orientation() === 'horizontal');
  protected readonly showDesc = computed(() => this.active() || this.alwaysShowDescription());

  protected readonly cls = computed(() =>
    [
      'bdl-ps__step',
      this.horizontal() ? 'bdl-ps__step--horizontal' : '',
      this.completed() ? 'bdl-ps__step--completed' : '',
      this.active() ? 'bdl-ps__step--active' : '',
      this.index === this.group.current() ? 'bdl-ps__step--current' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}

/** Step (variante "dot") — círculo pequeno + tail + título/descrição. Host = `<li>`. */
@Component({
  selector: 'li[bdlStep]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './progress-steps.component.scss',
  template: `
    <div class="bdl-ps__icon-container">
      <div class="bdl-ps__icon">@if (active()) {<div class="bdl-ps__inner-icon"></div>}</div>
    </div>
    @if (!isLast()) {
      <div class="bdl-ps__tail" aria-hidden="true"></div>
    }
    <div class="bdl-ps__content">
      <div class="bdl-ps__title">{{ title() }}</div>
      @if (showDesc()) {
        <div class="bdl-ps__desc"><ng-content /></div>
      }
    </div>
  `,
  host: { '[class]': 'cls()' },
})
export class BdlStep extends StepBase {}

/** NumberedStep — círculo grande numerado (check ao concluir) + tail. Host = `<li>`. */
@Component({
  selector: 'li[bdlNumberedStep]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [BdlCheck],
  styleUrl: './progress-steps.component.scss',
  template: `
    <div class="bdl-ps__num-icon">
      @if (completed()) {
        <bdl-check [size]="30" title="" />
      } @else {
        <span>{{ index + 1 }}</span>
      }
    </div>
    @if (!isLast()) {
      <div class="bdl-ps__num-tail" aria-hidden="true"></div>
    }
    <div class="bdl-ps__content">
      <div class="bdl-ps__title">{{ title() }}</div>
      @if (showDesc()) {
        <div class="bdl-ps__desc"><ng-content /></div>
      }
    </div>
  `,
  host: { '[class]': 'cls()' },
})
export class BdlNumberedStep extends StepBase {}
