import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Subject, catchError, debounceTime, map, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BdlInput } from '@epogram/bdl/input';
import { Button } from '@epogram/bdl/button';
import { HelpTagOption, HelpTagSource } from './help-tags.model';
import { tr } from '@epogram/bdl';

/**
 * HelpTags — o campo de dúvida de um programa de Ajuda (doc/v3/programacao/plano-ajuda-etiquetas-e-comunidade, Fase 1).
 *
 * A pessoa digita a dúvida e toca no **+** (ou Enter): o texto vira uma etiqueta do programa, já escolhida, que
 * aparece na hora para todos (D2, D17). Embaixo, sem digitar nada, as 6 dúvidas mais escolhidas (D3a); digitando, as
 * parecidas, com "Já perguntaram isso?" (D3) — quem tem a mesma dúvida só toca nela. Uma dúvida por envio (D22):
 * escolher outra troca a escolhida; tocar de novo na escolhida desmarca.
 *
 * Cada etiqueta é um botão de alternar (`aria-pressed`), que diz quantas pessoas a têm e se está resolvida. A lista
 * é anunciada por uma região viva. O campo não chama a API: recebe a fonte (`source`) de quem monta o formulário.
 */
@Component({
  selector: 'bdl-help-tags',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, RouterLink, BdlInput, Button],
  styleUrl: './help-tags.component.scss',
  template: `
    <div class="bdl-help-tags">
      <div class="bdl-help-tags__row">
        <bdl-input
          class="bdl-help-tags__input"
          [inputId]="inputId()"
          [value]="draft()"
          [placeholder]="'form.helpTags.placeholder' | translate"
          [ariaLabel]="label()"
          [ariaDescribedby]="inputId() + '-hint'"
          (valueChange)="onDraft($event)"
          (keydown.enter)="add($event)"
        />
        <bdl-button
          kind="secondary"
          [ariaLabel]="'form.helpTags.add' | translate"
          [disabled]="adding() || !canAdd()"
          [isLoading]="adding()"
          (buttonClick)="add()"
        >
          <span class="material-symbols-rounded" aria-hidden="true">add</span>
        </bdl-button>
      </div>
      <p class="bdl-help-tags__hint" [id]="inputId() + '-hint'">{{ 'form.helpTags.hint' | translate }}</p>
      @if (error(); as message) {
        <p class="bdl-help-tags__error" role="alert">{{ message }}</p>
      }

      @if (value(); as chosen) {
        <p class="bdl-help-tags__chosen">
          <span class="material-symbols-rounded" aria-hidden="true">check_circle</span>
          <span>{{ 'form.helpTags.chosen' | translate: { title: chosen } }}</span>
        </p>
      }

      <p class="bdl-help-tags__heading" [id]="inputId() + '-list'">{{ heading() }}</p>
      <p class="bdl-help-tags__sr" role="status" aria-live="polite">{{ announcement() }}</p>
      @if (tags().length) {
        <ul class="bdl-help-tags__list" [attr.aria-labelledby]="inputId() + '-list'">
          @for (tag of tags(); track tag.id) {
            <li>
              @if (tag.resolved && tag.topicPath) {
                <!-- D6: a dúvida resolvida leva direto ao tópico com a solução. -->
                <a class="bdl-help-tags__tag bdl-help-tags__tag--resolved" [routerLink]="tag.topicPath">
                  <span class="bdl-help-tags__title">{{ tag.title }}</span>
                  <span class="bdl-help-tags__meta">{{ 'form.helpTags.resolvedLink' | translate }}</span>
                </a>
              } @else {
                <button
                  type="button"
                  class="bdl-help-tags__tag"
                  [class.bdl-help-tags__tag--on]="tag.title === value()"
                  [attr.aria-pressed]="tag.title === value() ? 'true' : 'false'"
                  (click)="toggle(tag)"
                >
                  <span class="bdl-help-tags__title">{{ tag.title }}</span>
                  <span class="bdl-help-tags__meta">
                    {{ countText(tag.count) }}
                    @if (tag.resolved) {
                      · {{ 'form.helpTags.resolved' | translate }}
                    }
                  </span>
                  <span class="material-symbols-rounded bdl-help-tags__icon" aria-hidden="true">{{
                    tag.title === value() ? 'check_circle' : 'add_circle'
                  }}</span>
                </button>
              }
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class BdlHelpTags {
  private readonly destroyRef = inject(DestroyRef);

  readonly source = input<HelpTagSource | null>(null);
  readonly label = input<string>('');
  readonly inputId = input<string>('help-tags');
  /** O título da dúvida escolhida; vazio = nenhuma. */
  readonly value = input<string>('');
  readonly valueChange = output<string>();

  protected readonly draft = signal('');
  protected readonly tags = signal<readonly HelpTagOption[]>([]);
  protected readonly adding = signal(false);
  protected readonly error = signal<string | null>(null);
  private readonly searched = signal('');
  private readonly queries = new Subject<string>();

  protected readonly canAdd = computed(() => this.draft().trim().length >= 3);
  protected readonly heading = computed(() => {
    if (!this.searched().trim()) return this.tags().length ? tr('form.helpTags.popular') : tr('form.helpTags.none');
    return this.tags().length ? tr('form.helpTags.similar') : tr('form.helpTags.noSimilar');
  });
  protected readonly announcement = computed(() =>
    this.searched().trim() ? tr('form.helpTags.found', { count: this.tags().length }) : '',
  );

  constructor() {
    this.queries
      .pipe(
        debounceTime(250),
        switchMap((q) => {
          const source = this.source();
          const none: readonly HelpTagOption[] = [];
          if (!source) return of({ q, list: none });
          // Falhar a busca não trava o campo: a lista fica vazia e o + continua.
          return source.list(q).pipe(
            map((list) => ({ q, list })),
            catchError(() => of({ q, list: none })),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ q, list }) => {
        this.searched.set(q);
        this.tags.set(list);
      });
    // A fonte chega com o formulário: carrega as mais escolhidas.
    effect(() => {
      if (this.source()) untracked(() => this.queries.next(''));
    });
  }

  protected countText(count: number): string {
    return tr(count === 1 ? 'form.helpTags.people.one' : 'form.helpTags.people.other', { count });
  }

  protected onDraft(text: string): void {
    this.draft.set(text);
    this.error.set(null);
    this.queries.next(text);
  }

  protected toggle(tag: HelpTagOption): void {
    this.valueChange.emit(tag.title === this.value() ? '' : tag.title);
  }

  /** O +: cria a dúvida (ou acha a que já existe com o mesmo texto) e a deixa escolhida. */
  protected add(event?: Event): void {
    event?.preventDefault();
    const source = this.source();
    const title = this.draft().trim();
    if (!source || this.adding()) return;
    if (title.length < 3) {
      this.error.set(tr('form.helpTags.short'));
      return;
    }
    this.adding.set(true);
    this.error.set(null);
    source.create(title).subscribe({
      next: (tag) => {
        this.adding.set(false);
        this.draft.set('');
        this.valueChange.emit(tag.title);
        this.queries.next('');
      },
      error: (err: { statusCode?: number; errors?: { code?: string } }) => {
        this.adding.set(false);
        const code = err?.errors?.code ?? '';
        this.error.set(
          err?.statusCode === 401
            ? tr('form.helpTags.login')
            : code.endsWith('title-long')
              ? tr('form.helpTags.long')
              : code.endsWith('title-short')
                ? tr('form.helpTags.short')
                : tr('form.helpTags.error'),
        );
      },
    });
  }
}
