import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, output, inject } from '@angular/core';
import { FilterAttribute, decodeLocation } from './filter-menu.model';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { countText } from '@epogram/bdl';

/**
 * FilterAttributeList — etapa 0 do FilterMenu: lista de atributos (linhas com chevron
 * + rótulo do valor selecionado). Cópia BDL de @shared/.../filter-attribute-list,
 * estilos via --bdl-*. Seletor bdl-filter-attribute-list.
 */
@Component({
  selector: 'bdl-filter-attribute-list',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="fal-header">
      <div class="fal-header__left">
        <button class="fal-header__back" type="button" [attr.aria-label]="'bdl.filter.close' | translate" (click)="close.emit()">
          <span class="material-symbols-rounded" aria-hidden="true">arrow_back</span>
        </button>
        <span class="fal-header__title">
          @if (resultCount() !== null) {
            {{ resultCountLabel() }}
          } @else {
            {{ 'bdl.filter.title' | translate }}
          }
        </span>
      </div>
    </div>

    <ul class="fal-list" role="list" [attr.aria-label]="'bdl.filter.attributes' | translate">
      @for (attr of attributes(); track attr.key) {
        <li class="fal-list__item">
          <button
            class="fal-row"
            type="button"
            [attr.data-attribute]="attr.key"
            [class.fal-row--active]="hasSelection(attr)"
            [attr.aria-label]="attr.name + (hasSelection(attr) ? ': ' + selectionLabel(attr) : '')"
            (click)="attributeSelect.emit(attr)"
          >
            <span class="fal-row__content">
              <span class="fal-row__name">{{ attr.name }}</span>
              @if (hasSelection(attr)) {
                <span class="fal-row__value">{{ selectionLabel(attr) }}</span>
              }
            </span>
            <span class="material-symbols-rounded fal-row__chevron" aria-hidden="true">chevron_right</span>
          </button>
        </li>
      }
    </ul>
  `,
  styles: `
    bdl-filter-attribute-list .fal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--bdl-sizing-scale500) var(--bdl-sizing-scale600);
      border-bottom: 1px solid var(--bdl-border-transparent);
    }
    bdl-filter-attribute-list .fal-header__left { display: flex; align-items: center; gap: var(--bdl-sizing-scale100); }
    bdl-filter-attribute-list .fal-header__back {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      background: transparent;
      border-radius: 50%;
      cursor: pointer;
      color: var(--bdl-content-primary);
      transition: background var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-filter-attribute-list .fal-header__back:hover { background: var(--bdl-background-secondary); }
    bdl-filter-attribute-list .fal-header__back:focus-visible { outline: 2px solid var(--bdl-destaque); outline-offset: 2px; }
    bdl-filter-attribute-list .fal-header__back .material-symbols-rounded { font-size: 20px; }
    bdl-filter-attribute-list .fal-header__title { font: var(--bdl-font-HeadingXSmall); color: var(--bdl-content-primary); }

    bdl-filter-attribute-list .fal-list { list-style: none; margin: 0; padding: 0; }
    bdl-filter-attribute-list .fal-list__item { border-bottom: 1px solid var(--bdl-border-transparent); }
    bdl-filter-attribute-list .fal-list__item:last-child { border-bottom: none; }

    bdl-filter-attribute-list .fal-row {
      display: flex;
      align-items: center;
      width: 100%;
      padding: var(--bdl-sizing-scale600);
      border: none;
      background: transparent;
      cursor: pointer;
      text-align: left;
      border-radius: var(--bdl-radius-300);
      transition: background var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-filter-attribute-list .fal-row:hover { background: var(--bdl-background-secondary); }
    bdl-filter-attribute-list .fal-row:focus-visible { outline: 2px solid var(--bdl-destaque); outline-offset: -2px; }
    bdl-filter-attribute-list .fal-row--active { background: var(--bdl-content-primary); }
    bdl-filter-attribute-list .fal-row--active:hover { background: var(--bdl-content-secondary); }
    bdl-filter-attribute-list .fal-row--active .fal-row__name,
    bdl-filter-attribute-list .fal-row--active .fal-row__value,
    bdl-filter-attribute-list .fal-row--active .fal-row__chevron { color: var(--bdl-content-inverse-primary); }

    bdl-filter-attribute-list .fal-row__content { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    bdl-filter-attribute-list .fal-row__name { font-size: 1rem; font-weight: var(--bdl-font-weight-bold); color: var(--bdl-content-primary); line-height: 1.3; }
    bdl-filter-attribute-list .fal-row__value {
      font-size: 0.875rem;
      color: var(--bdl-content-primary);
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    bdl-filter-attribute-list .fal-row__chevron { font-size: 20px; color: var(--bdl-content-tertiary); flex-shrink: 0; margin-left: var(--bdl-sizing-scale300); }
  `,
})
export class FilterAttributeList {
  private readonly translate = inject(TranslateService);

  readonly attributes = input.required<FilterAttribute[]>();
  readonly resultCount = input<number | null>(null);
  readonly attributeSelect = output<FilterAttribute>();
  readonly close = output<void>();

  /** "1 resultado" / "12 resultados" — o plural fixo entregava "1 resultados". */
  protected readonly resultCountLabel = computed(() => {
    const count = this.resultCount() ?? 0;
    return countText(this.translate, count, 'bdl.filter.results');
  });

  hasSelection(attribute: FilterAttribute): boolean {
    const v = attribute.selectedValue;
    if (v === undefined || v === null || v === '') return false;
    if (Array.isArray(v)) return v.length > 0;
    return true;
  }

  selectionLabel(attribute: FilterAttribute): string {
    const v = attribute.selectedValue;
    if (!v) return '';
    if (attribute.control.type === 'location' && !Array.isArray(v)) {
      // `BR:Florianópolis` é o valor técnico; quem lê quer a cidade e o país.
      const place = decodeLocation(v);
      return place ? `${place.city}, ${place.country}` : v;
    }
    const opts = attribute.control.options;
    if (Array.isArray(v)) {
      return v.map((val) => opts.find((o) => o.value === val)?.label ?? val).join(', ');
    }
    return opts.find((o) => o.value === v)?.label ?? String(v);
  }
}
