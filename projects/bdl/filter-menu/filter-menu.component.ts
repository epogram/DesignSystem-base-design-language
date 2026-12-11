import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FilterAttributeList } from './filter-attribute-list.component';
import { FilterDetail } from './filter-detail.component';
import {
  FilterAttribute,
  FilterCatalog,
  FilterLocationSource,
  FilterSelection,
  filtersOf,
  pruneHiddenValues,
  visibleAttributes,
} from './filter-menu.model';
import { TranslateModule } from '@ngx-translate/core';

/** Cache de seleções por catálogo: { catalogKey → { attrKey → value } } */
type SelectionCache = Record<string, Record<string, string | string[]>>;

/**
 * FilterMenu — menu de filtros em drill-down (catálogos → atributos → opções).
 * Cópia BDL desacoplada de @shared/.../search-filter-menu: SEM Router/URL — a
 * seleção é emitida via `filterChange` (o host decide persistir). Dirigido por
 * dados (`catalogs`), serve para qualquer contexto. Seletor bdl-filter-menu.
 */
@Component({
  selector: 'bdl-filter-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'bdl-filter-menu' },
  imports: [TranslateModule, FilterAttributeList, FilterDetail],
  template: `
    <div class="bfm-chip-bar">
      <div class="bfm-chip-track" #track>
        @for (catalog of catalogs(); track catalog.key) {
          <button
            #chipBtn
            class="bfm-chip"
            type="button"
            [class.bfm-chip--active]="isActive(catalog)"
            [class.bfm-chip--selected]="selectedCatalog()?.key === catalog.key && !isPanelOpen()"
            [attr.aria-pressed]="isActive(catalog)"
            [attr.aria-expanded]="catalog.attributes?.length ? isActive(catalog) : null"
            (click)="selectCatalog(catalog)"
          >
            <span>{{ catalog.label }}</span>
          </button>
        }
      </div>
    </div>

    @if (isPanelOpen() && (selectedCatalog()?.attributes?.length || isLoadingAttributes())) {
      <div class="bfm-backdrop" aria-hidden="true" (click)="closePanel()"></div>

      <div class="bfm-panel" role="dialog" [attr.aria-label]="'bdl.filter.of' | translate: { label: selectedCatalog()!.label }">
        @if (isLoadingAttributes()) {
          <div class="bfm-panel__loading" aria-live="polite" [attr.aria-label]="'bdl.filter.loading' | translate">
            <span class="bfm-panel__loading-spinner" aria-hidden="true"></span>
            <span>{{ 'bdl.filter.loadingEllipsis' | translate }}</span>
          </div>
        } @else if (currentStep() === 0) {
          <bdl-filter-attribute-list
            [attributes]="shownAttributes()"
            [resultCount]="resultCount()"
            (attributeSelect)="goToAttribute($event)"
            (close)="closePanel()"
          />
        }

        @if (currentStep() === 1 && selectedAttribute()) {
          <bdl-filter-detail
            [attribute]="selectedAttribute()!"
            [locationSource]="locationSource()"
            (back)="goBack()"
            (valueChange)="onFilterValue($event)"
            (reset)="onResetAttribute()"
          />
        }
      </div>
    }
  `,
  styles: `
    .bdl-filter-menu { display: block; }

    .bdl-filter-menu .bfm-chip-bar {
      padding: var(--bdl-sizing-scale500) 0;
      border-bottom: 1px solid var(--bdl-border-transparent);
      position: sticky;
      top: 0;
      background: var(--bdl-background-primary);
      z-index: 100;
      overflow: hidden;
    }
    .bdl-filter-menu .bfm-chip-track {
      display: flex;
      gap: var(--bdl-sizing-scale300);
      padding: 0 var(--bdl-sizing-scale600);
      overflow-x: auto;
      scrollbar-width: none;
      cursor: grab;
      user-select: none;
    }
    .bdl-filter-menu .bfm-chip-track::-webkit-scrollbar { display: none; }

    .bdl-filter-menu .bfm-chip {
      display: inline-flex;
      align-items: center;
      height: 40px;
      padding: 0 var(--bdl-sizing-scale600);
      border-radius: var(--bdl-tag-border-radius);
      border: none;
      background: var(--bdl-background-secondary);
      color: var(--bdl-content-primary);
      font: var(--bdl-font-LabelSmall);
      font-weight: var(--bdl-font-weight-bold);
      cursor: pointer;
      white-space: nowrap;
      transition:
        background var(--bdl-timing-150) var(--bdl-ease-out),
        color var(--bdl-timing-150) var(--bdl-ease-out);
      flex-shrink: 0;
    }
    .bdl-filter-menu .bfm-chip:not(.bfm-chip--active):not(.bfm-chip--selected):hover {
      background: var(--bdl-background-tertiary);
    }
    .bdl-filter-menu .bfm-chip--active,
    .bdl-filter-menu .bfm-chip--selected {
      background: var(--bdl-content-primary);
      color: var(--bdl-content-inverse-primary);
    }

    .bdl-filter-menu .bfm-backdrop { position: fixed; inset: 0; z-index: 90; }

    .bdl-filter-menu .bfm-panel {
      position: relative;
      z-index: 91;
      background: var(--bdl-background-primary);
      border-bottom: 1px solid var(--bdl-border-transparent);
      animation: bfm-panel-in var(--bdl-timing-200) cubic-bezier(0.16, 1, 0.3, 1) both;
      min-height: 200px;
    }
    .bdl-filter-menu .bfm-panel__loading {
      display: flex;
      align-items: center;
      gap: var(--bdl-sizing-scale500);
      padding: var(--bdl-sizing-scale800) var(--bdl-sizing-scale600);
      font: var(--bdl-font-ParagraphMedium);
      color: var(--bdl-content-secondary);
    }
    .bdl-filter-menu .bfm-panel__loading-spinner {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid var(--bdl-border-transparent);
      border-top-color: var(--bdl-destaque);
      animation: bfm-spin 0.7s linear infinite;
      flex-shrink: 0;
    }

    @keyframes bfm-spin { to { transform: rotate(360deg); } }
    @keyframes bfm-panel-in {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `,
})
export class FilterMenu {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  readonly catalogs = input.required<FilterCatalog[]>();
  readonly resultCount = input<number | null>(null);
  /**
   * O chip que o host considera ativo (ex.: o `chip=` da URL). `undefined` = o menu decide
   * sozinho, como sempre fez; `null` = nenhum chip. Com painel aberto, a escolha de quem
   * está clicando vence.
   */
  readonly activeKey = input<string | null | undefined>(undefined);
  /** Países e busca de cidades para o controle `location`. Sem ele, o controle não desenha. */
  readonly locationSource = input<FilterLocationSource | null>(null);

  /** Emite o catálogo clicado — use no host para carregar `attributes` sob demanda (api). */
  readonly catalogSelect = output<FilterCatalog>();
  /** Emite o estado de filtros do catálogo ativo — o host decide se persiste (URL/store/etc.). */
  readonly filterChange = output<FilterSelection>();

  readonly selectedCatalog = signal<FilterCatalog | null>(null);
  readonly selectedAttribute = signal<FilterAttribute | null>(null);
  readonly isPanelOpen = signal(false);
  readonly currentStep = signal<0 | 1>(0);
  readonly isLoadingAttributes = signal(false);

  private readonly _selections = signal<SelectionCache>({});

  /** Os atributos que a lista mostra: só os visíveis, cada um com as opções visíveis. */
  protected readonly shownAttributes = computed(() => visibleAttributes(this.selectedCatalog()?.attributes ?? []));

  private readonly trackRef = viewChild<ElementRef<HTMLDivElement>>('track');
  private readonly chipRefs = viewChildren<ElementRef<HTMLButtonElement>>('chipBtn');

  constructor() {
    // O chip ativo dito pelo host (link aberto com `chip=`, "voltar" do navegador).
    effect(() => {
      const key = this.activeKey();
      const catalogs = this.catalogs();
      if (key === undefined) return;
      untracked(() => {
        if (this.isPanelOpen() || this.isLoadingAttributes()) return;
        const current = this.selectedCatalog();
        if (key === null) {
          if (current) this.selectedCatalog.set(null);
          return;
        }
        if (current?.key === key) return;
        const catalog = catalogs.find((item) => item.key === key);
        if (catalog) this.selectedCatalog.set(this._withSelections(catalog));
      });
    });

    // Auto-abre o painel quando o host injeta os atributos carregados da API.
    effect(() => {
      const current = this.selectedCatalog();
      if (!current || !this.isLoadingAttributes()) return;
      const updated = this.catalogs().find((c) => c.key === current.key);
      if (!updated) return;

      if (updated.attributes?.length) {
        this.selectedCatalog.set(this._withSelections(updated));
        this.isLoadingAttributes.set(false);
        this.openPanel();
        return;
      }

      // O host desistiu de carregar (erro na API, catálogo sem filtros) e sinaliza
      // trocando a origem para `static`. Sem esta saída o painel giraria para sempre:
      // quem entra no carregamento é o clique, e só o host sabe que ele terminou.
      if (updated.attributesSource !== 'api') {
        this.isLoadingAttributes.set(false);
        this.closePanel();
      }
    });

    // Faz o chip selecionado entrar na área visível ao mudar a seleção.
    effect(() => {
      const catalog = this.selectedCatalog();
      const chips = this.catalogs();
      const refs = this.chipRefs();
      const track = this.trackRef()?.nativeElement;
      if (!catalog || !track) return;
      const idx = chips.findIndex((c) => c.key === catalog.key);
      if (idx !== -1 && refs[idx]) {
        const chip = refs[idx].nativeElement;
        const { offsetLeft: chipLeft, offsetWidth: chipW } = chip;
        const { scrollLeft, offsetWidth } = track;
        if (chipLeft < scrollLeft) track.scrollLeft = chipLeft;
        else if (chipLeft + chipW > scrollLeft + offsetWidth) track.scrollLeft = chipLeft + chipW - offsetWidth;
      }
    });

    // Arrastar para rolar a barra de chips.
    effect((onCleanup) => {
      const track = this.trackRef()?.nativeElement;
      if (!track) return;
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;
      let isDragging = false;
      const onMouseDown = (e: MouseEvent) => {
        isDown = true;
        isDragging = false;
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
        track.style.cursor = 'grabbing';
      };
      const onMouseUp = () => {
        if (!isDown) return;
        isDown = false;
        track.style.cursor = 'grab';
      };
      const onMouseMove = (e: MouseEvent) => {
        if (!isDown) return;
        e.preventDefault();
        const walk = e.pageX - track.offsetLeft - startX;
        if (Math.abs(walk) > 5) isDragging = true;
        track.scrollLeft = scrollLeft - walk;
      };
      const onClickCapture = (e: Event) => {
        if (isDragging) {
          e.stopPropagation();
          isDragging = false;
        }
      };
      track.addEventListener('mousedown', onMouseDown);
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      track.addEventListener('click', onClickCapture, true);
      onCleanup(() => {
        track.removeEventListener('mousedown', onMouseDown);
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        track.removeEventListener('click', onClickCapture, true);
      });
    });
  }

  // ── Ações públicas ──────────────────────────────────────────────────────────

  selectCatalog(catalog: FilterCatalog): void {
    const isSame = this.selectedCatalog()?.key === catalog.key;
    this.selectedCatalog.set(this._withSelections(catalog));
    this.catalogSelect.emit(catalog);

    const hasAttributes = catalog.attributes && catalog.attributes.length > 0;

    if (!hasAttributes) {
      if (catalog.attributesSource === 'api') {
        this.isLoadingAttributes.set(true);
        this.isPanelOpen.set(true);
        this.currentStep.set(0);
      } else {
        this.closePanel();
      }
      return;
    }

    this.isLoadingAttributes.set(false);

    if (isSame && this.isPanelOpen()) {
      this.closePanel();
    } else {
      this.openPanel();
    }
  }

  openPanel(): void {
    this.currentStep.set(0);
    this.selectedAttribute.set(null);
    this.isPanelOpen.set(true);
  }

  closePanel(): void {
    this.isPanelOpen.set(false);
    this.currentStep.set(0);
    this.selectedAttribute.set(null);
  }

  goToAttribute(attribute: FilterAttribute): void {
    this.selectedAttribute.set(attribute);
    this.currentStep.set(1);
  }

  goBack(): void {
    const from = this.selectedAttribute()?.key ?? null;
    this.currentStep.set(0);
    this.selectedAttribute.set(null);
    // O foco volta para a linha de onde se saiu: sem isso quem navega pelo teclado cai no
    // começo da página a cada atributo visitado.
    if (from) {
      afterNextRender(
        () => {
          const row = this.host.nativeElement.querySelector<HTMLElement>(
            `.fal-row[data-attribute="${CSS.escape(from)}"]`,
          );
          row?.focus();
        },
        { injector: this.injector },
      );
    }
  }

  onFilterValue(value: string | string[]): void {
    const attr = this.selectedAttribute();
    if (!attr) return;
    const catalog = this.selectedCatalog();
    if (!catalog?.attributes) return;

    // Gravar o valor pode esconder outro atributo (trocar o Tipo esconde o Nível) ou uma
    // opção (as faixas em horas): o que ficou escondido perde o valor aqui, antes de emitir.
    const updatedAttributes = pruneHiddenValues(
      catalog.attributes.map((a) => (a.key === attr.key ? { ...a, selectedValue: value } : a)),
    );

    this._selections.update((s) => ({
      ...s,
      [catalog.key]: Object.fromEntries(updatedAttributes.map((a) => [a.key, a.selectedValue ?? ''])),
    }));

    this.selectedCatalog.set({ ...catalog, attributes: updatedAttributes });
    const shown = visibleAttributes(updatedAttributes).find((a) => a.key === attr.key);
    this.selectedAttribute.set(shown ?? { ...attr, selectedValue: value });

    this.filterChange.emit({ catalog: catalog.key, filters: filtersOf(updatedAttributes) });
  }

  onResetAttribute(): void {
    const attr = this.selectedAttribute();
    if (!attr) return;
    this.onFilterValue(attr.control.type === 'checkbox' ? [] : '');
  }
  isActive(catalog: FilterCatalog): boolean {
    return this.selectedCatalog()?.key === catalog.key && this.isPanelOpen();
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  /** Mescla seleções salvas nos atributos do catálogo (sem mutação). */
  private _withSelections(catalog: FilterCatalog): FilterCatalog {
    const saved = this._selections()[catalog.key];
    if (!saved || !catalog.attributes?.length) return catalog;
    return {
      ...catalog,
      attributes: catalog.attributes.map((attr) => {
        const v = saved[attr.key];
        return v !== undefined ? { ...attr, selectedValue: v } : attr;
      }),
    };
  }
}
