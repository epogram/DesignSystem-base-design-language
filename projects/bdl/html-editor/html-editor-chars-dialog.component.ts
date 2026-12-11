import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, output, signal } from '@angular/core';
import { HtmlEditorDialog } from './html-editor-dialog.component';
import { SPECIAL_CHARS } from './html-editor.data';
import { nextId } from './html-editor.utils';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

const COLUMNS = 8;

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/**
 * Grade de caracteres especiais por categoria, com busca pelo nome. A grade é UMA parada de Tab (roving
 * tabindex): setas andam, Enter insere. Cada caractere leva o nome no `aria-label`.
 */
@Component({
  selector: 'bdl-he-chars-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, HtmlEditorDialog],
  template: `
    <bdl-he-dialog [title]="'editor.caracteresEspeciais' | translate" size="wide" (closeRequest)="cancelled.emit()">
      <div class="bdl-he-chars">
        <div class="bdl-he-form__field">
          <label class="bdl-he-form__label" [for]="searchId">{{ 'org.list.buscarPeloNome' | translate }}</label>
          <input
            class="bdl-he-form__input"
            type="search"
            autocomplete="off"
            data-autofocus
            [id]="searchId"
            [value]="query()"
            (input)="query.set($any($event.target).value); active.set(0)"
          />
        </div>
        <div class="bdl-he-chars__tabs" role="group" [attr.aria-label]="'explore.categories' | translate">
          @for (group of groups; track group.id) {
            <button
              type="button"
              class="bdl-he-chars__tab"
              [attr.aria-pressed]="!query() && group.id === groupId()"
              (click)="query.set(''); groupId.set(group.id); active.set(0)"
            >
              {{ group.label }}
            </button>
          }
        </div>
        @if (visible().length) {
          <div class="bdl-he-chars__grid" role="grid" [attr.aria-label]="gridLabel()" (keydown)="onKeydown($event)">
            @for (row of rows(); track $index; let r = $index) {
              <div role="row" class="bdl-he-chars__row">
                @for (item of row; track item[0]; let c = $index) {
                  <button
                    type="button"
                    role="gridcell"
                    class="bdl-he-chars__cell"
                    [attr.tabindex]="r * columns + c === active() ? 0 : -1"
                    [attr.aria-label]="item[1]"
                    [title]="item[1]"
                    [attr.data-index]="r * columns + c"
                    (focus)="active.set(r * columns + c)"
                    (click)="picked.emit(item[0])"
                  >
                    {{ item[0] }}
                  </button>
                }
              </div>
            }
          </div>
          <p class="bdl-he-chars__preview" aria-live="polite">
            <span class="bdl-he-chars__big" aria-hidden="true">{{ current()?.[0] }}</span>
            {{ current()?.[1] }}
          </p>
        } @else {
          <p class="bdl-he-form__hint" role="status">{{ 'editor.nenhumCaractereComEsse' | translate }}</p>
        }
      </div>
    </bdl-he-dialog>
  `,
})
export class HtmlEditorCharsDialog {
  readonly picked = output<string>();
  readonly cancelled = output<void>();

  // Os nomes dos caracteres moram no data.ts como chaves; aqui viram texto do idioma atual.
  protected readonly groups = SPECIAL_CHARS.map((g) => ({
    ...g,
    chars: g.chars.map(([char, name]) => [char, tr(name)] as const),
  }));
  protected readonly columns = COLUMNS;
  protected readonly searchId = nextId('he-chars-search');
  protected readonly query = signal('');
  protected readonly groupId = signal(this.groups[0].id);
  protected readonly active = signal(0);

  protected readonly visible = computed(() => {
    const q = normalize(this.query().trim());
    if (q) return this.groups.flatMap((g) => g.chars).filter(([char, name]) => char === q || normalize(name).includes(q));
    return this.groups.find((g) => g.id === this.groupId())?.chars ?? [];
  });
  protected readonly rows = computed(() => {
    const list = this.visible();
    const rows: (readonly [string, string])[][] = [];
    for (let i = 0; i < list.length; i += COLUMNS) rows.push(list.slice(i, i + COLUMNS));
    return rows;
  });
  protected readonly current = computed<readonly [string, string] | null>(() => this.visible()[this.active()] ?? null);
  protected readonly gridLabel = computed(() =>
    this.query() ? tr('editor.searchResult') : (this.groups.find((g) => g.id === this.groupId())?.label ?? ''),
  );

  protected onKeydown(event: KeyboardEvent): void {
    const total = this.visible().length;
    const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLUMNS, ArrowUp: -COLUMNS };
    let next = this.active();
    if (event.key in moves) next += moves[event.key];
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = total - 1;
    else return;
    event.preventDefault();
    next = Math.min(total - 1, Math.max(0, next));
    this.active.set(next);
    const grid = event.currentTarget as HTMLElement;
    grid.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  }
}
