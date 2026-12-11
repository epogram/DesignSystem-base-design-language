import { NgComponentOutlet, NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Type,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FlyoutDrillDown } from './flyout-drill-down';
import {
  MenuComponentRegistry,
  MenuItem,
  MenuSection,
  MenuSectionDetail,
} from './flyout-menu.model';

type NavLevel = 'sections' | 'items' | 'detail';

interface NavState {
  level: NavLevel;
  sectionId?: string;
  item?: MenuItem;
}

/**
 * FlyoutNav — navegação drill-down de 3 níveis (sections → items → detail).
 * Cópia BDL fiel de @shared/.../side-menu, desacoplada: SEM MenuApi/Router/
 * ComponentIntegrator. Recebe `sections` (input) e emite `sectionOpen` (lazy-load)
 * e `itemActivate` (navegação). Estilo via --bdl-* (bdl-tokens). Seletor bdl-flyout-nav.
 */
@Component({
  selector: 'bdl-flyout-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, NgComponentOutlet, NgOptimizedImage],
  // A pilha de níveis que um item-componente abre DENTRO de si. Fornecida aqui (e não em
  // `root`) porque só faz sentido dentro da gaveta: o componente embutido é criado pelo
  // `ngComponentOutlet` deste template, então herda este injetor. Em modo página, a mesma
  // tela injeta `{ optional: true }` e recebe `null` — ver `FlyoutDrillDown`.
  providers: [FlyoutDrillDown],
  template: `
    @if (loading()) {
      <div class="flyout-nav-loading" aria-busy="true" [attr.aria-label]="'bdl.flyout.loading' | translate">
        @for (_ of [1, 2, 3]; track $index) {
          <div class="flyout-nav-skeleton"></div>
        }
      </div>
    } @else {
      @switch (navState().level) {
        @case ('sections') {
          <ul class="flyout-nav-list" role="list">
            @for (section of sections(); track section.id) {
              <li>
                <button
                  class="flyout-nav-row"
                  type="button"
                  [attr.aria-label]="section.name | translate"
                  (click)="openSection(section.id)"
                >
                  <div class="flyout-nav-row__content">
                    <span class="flyout-nav-row__title">{{ section.name | translate }}</span>
                    <span class="flyout-nav-row__desc">{{ section.description | translate }}</span>
                  </div>
                  <span class="material-symbols-rounded flyout-nav-row__arrow" aria-hidden="true">arrow_forward_ios</span>
                </button>
              </li>
            }
          </ul>
        }

        @case ('items') {
          <ul class="flyout-nav-list" role="list">
            @for (item of currentSection()?.items ?? []; track item.name) {
              <li>
                <button
                  class="flyout-nav-row flyout-nav-row--with-icon"
                  type="button"
                  [attr.aria-label]="item.name | translate"
                  (click)="openItem(item)"
                >
                  @if (item.iconUrl) {
                    <!-- Marca no lugar do glifo. Decorativa: quem nomeia a linha é o
                         aria-label do botão, então alt vazio — um alt aqui repetiria o
                         nome do item para quem usa leitor de tela. -->
                    <img
                      class="flyout-nav-row__icon flyout-nav-row__icon--mark"
                      [ngSrc]="item.iconUrl"
                      width="24"
                      height="24"
                      alt=""
                      aria-hidden="true"
                    />
                  } @else {
                    <span class="material-symbols-rounded flyout-nav-row__icon" aria-hidden="true">{{ item.icon }}</span>
                  }
                  <div class="flyout-nav-row__content">
                    <span class="flyout-nav-row__title">{{ item.name | translate }}</span>
                    <span class="flyout-nav-row__desc">{{ item.description | translate }}</span>
                  </div>
                  @if (item.routerLink === null) {
                    <span class="material-symbols-rounded flyout-nav-row__arrow" aria-hidden="true">arrow_forward_ios</span>
                  }
                </button>
              </li>
            }
          </ul>
        }

        @case ('detail') {
          @if (navState().item!.component; as descriptor) {
            @if (detailComponent(); as cmp) {
              <div class="flyout-nav-embed">
                <ng-container [ngComponentOutlet]="cmp" [ngComponentOutletInputs]="detailInputs()" />
              </div>
            } @else {
              <p class="flyout-nav-text flyout-nav-text--fallback">
                {{ 'menu.componentNotFound' | translate: { element: descriptor.element } }}
              </p>
            }
          } @else if (navState().item!.text) {
            <p class="flyout-nav-text">{{ navState().item!.text | translate }}</p>
          }
        }
      }
    }
  `,
  styles: `
    bdl-flyout-nav .flyout-nav-list { list-style: none; margin: 0; padding: 0; }

    bdl-flyout-nav .flyout-nav-row {
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      padding: var(--bdl-sizing-scale500) var(--bdl-sizing-scale800);
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      color: var(--bdl-content-primary);
      gap: var(--bdl-sizing-scale500);
      transition: background var(--bdl-timing-150) var(--bdl-ease-out);
    }
    bdl-flyout-nav .flyout-nav-row:hover { background: var(--bdl-overlay-hover); }
    bdl-flyout-nav .flyout-nav-row:focus-visible { outline: 2px solid var(--bdl-destaque); outline-offset: -2px; }

    bdl-flyout-nav .flyout-nav-row__icon { flex-shrink: 0; font-size: 1.5rem; color: var(--bdl-content-secondary); }

    /* Marca no lugar do glifo. Mesma caixa de 24px do símbolo ao lado: a coluna da esquerda é
       lida varrendo, e um ícone de outra largura desfaz essa coluna. */
    bdl-flyout-nav .flyout-nav-row__icon--mark { width: 24px; height: 24px; object-fit: contain; }

    /* A imagem é preta sobre transparente (contrato em flyout-menu.model.ts). No tema escuro ela
       inverte, como o glifo troca de cor — sem isso o mark sumiria no fundo escuro, que é
       exatamente o motivo de a variante colorida da marca não servir aqui. */
    html.dark bdl-flyout-nav .flyout-nav-row__icon--mark { filter: invert(1); }
    bdl-flyout-nav .flyout-nav-row__content { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    bdl-flyout-nav .flyout-nav-row__title {
      font-size: 1rem;
      font-weight: var(--bdl-font-weight-bold);
      color: var(--bdl-content-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    bdl-flyout-nav .flyout-nav-row__desc { font: var(--bdl-font-ParagraphSmall); color: var(--bdl-content-primary); line-height: 1.4; }
    bdl-flyout-nav .flyout-nav-row__arrow { flex-shrink: 0; font-size: 1.25rem; color: var(--bdl-content-tertiary); }

    bdl-flyout-nav .flyout-nav-text {
      padding: var(--bdl-sizing-scale600);
      font: var(--bdl-font-ParagraphMedium);
      color: var(--bdl-content-secondary);
      line-height: 1.5;
    }

    bdl-flyout-nav .flyout-nav-embed { padding: var(--bdl-sizing-scale600); }
    bdl-flyout-nav .flyout-nav-text--fallback { color: var(--bdl-content-negative, var(--bdl-content-secondary)); }

    bdl-flyout-nav .flyout-nav-loading { display: flex; flex-direction: column; gap: var(--bdl-sizing-scale600); padding: var(--bdl-sizing-scale600); }
    bdl-flyout-nav .flyout-nav-skeleton {
      height: 3.5rem;
      border-radius: var(--bdl-radius-300);
      background: var(--bdl-background-secondary);
      animation: flyout-nav-pulse 1.4s ease-in-out infinite;
    }
    @keyframes flyout-nav-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  `,
})
export class BdlFlyoutNav {
  /** Seções do nível raiz (com `items` carregados ou sob demanda via sectionOpen). */
  readonly sections = input.required<MenuSection[]>();
  readonly loading = input(false);
  /** Allow-list nome → classe para itens `component`. Fornecida pelo host. */
  readonly componentRegistry = input<MenuComponentRegistry>({});

  readonly closed = output<void>();
  /** Seção aberta — use para carregar `items` sob demanda (atualize o input `sections`). */
  readonly sectionOpen = output<string>();
  /** Item com routerLink clicado — o host navega. */
  readonly itemActivate = output<MenuItem>();

  readonly navState = signal<NavState>({ level: 'sections' });

  /** Seção atual resolvida do input pelo id (reflete itens carregados sob demanda). */
  readonly currentSection = computed(
    () => this.sections().find((s) => s.id === this.navState().sectionId) as MenuSectionDetail | undefined,
  );

  /**
   * A pilha de níveis abertos DENTRO de um item-componente.
   *
   * O que ela acrescenta ao drill-down: uma tela embutida com dois níveis próprios (índice e
   * documento, em "Termos e Políticas") passa a usar ESTE cabeçalho para voltar, em vez de
   * desenhar um segundo botão de voltar dentro do corpo. Ver `FlyoutDrillDown`.
   */
  protected readonly drillDown = inject(FlyoutDrillDown);

  // Retorna chaves i18n (traduzidas no header do bdl-flyout-menu). 'menu.root' é
  // o título do nível raiz; nos demais níveis, o name da seção/item (que já é uma chave).
  //
  // Um nível empurrado pela tela embutida ganha do título do item: o cabeçalho tem que dizer
  // onde a pessoa está, e ela está DENTRO do documento, não mais na lista dele.
  readonly currentTitle = computed(() => {
    const sub = this.drillDown.current();
    if (sub) return sub.title;

    const state = this.navState();
    if (state.level === 'items') return this.currentSection()?.name ?? 'menu.root';
    if (state.level === 'detail') return state.item!.name;
    return 'menu.root';
  });

  readonly canGoBack = computed(
    () => this.drillDown.depth() > 0 || this.navState().level !== 'sections',
  );

  /** Classe resolvida do registry para o item em detalhe (null => cai no texto). */
  readonly detailComponent = computed<Type<unknown> | null>(() => {
    const element = this.navState().item?.component?.element;
    return element ? (this.componentRegistry()[element] ?? null) : null;
  });

  /** @Input passados ao componente embutido via NgComponentOutlet. */
  readonly detailInputs = computed<Record<string, unknown>>(
    () => this.navState().item?.component?.input ?? {},
  );

  openSection(id: string): void {
    // Sair do detalhe destrói o componente embutido: os níveis que ele empurrou não existem
    // mais, e executar o `back` deles seria mexer no estado de uma tela que já foi embora.
    // Por isso `clear` (sem callbacks) e não `pop`. Vale para os três pontos abaixo.
    this.drillDown.clear();
    this.navState.set({ level: 'items', sectionId: id });
    const section = this.sections().find((s) => s.id === id) as MenuSectionDetail | undefined;
    if (!section?.items?.length) this.sectionOpen.emit(id);
  }

  openItem(item: MenuItem): void {
    if (item.routerLink) {
      this.itemActivate.emit(item);
      if (item.routerLink.closeMenu) this.closed.emit();
      return;
    }
    this.drillDown.clear();
    this.navState.update((s) => ({ ...s, level: 'detail', item }));
  }

  /**
   * Volta um nível — e o nível pode ser DE DENTRO da tela embutida.
   *
   * A pilha da tela vem primeiro: quem está lendo um documento dentro de "Termos e Políticas"
   * espera voltar para a lista de documentos, não para a lista de itens do menu. Só quando
   * ela se esgota é que o drill-down da gaveta anda.
   */
  goBack(): void {
    if (this.drillDown.pop()) return;

    const state = this.navState();
    if (state.level === 'detail') {
      this.navState.set({ level: 'items', sectionId: state.sectionId });
    } else if (state.level === 'items') {
      this.navState.set({ level: 'sections' });
    }
  }

  reset(): void {
    this.drillDown.clear();
    this.navState.set({ level: 'sections' });
  }
}
