import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  ElementRef,
  OnInit,
  OnDestroy,
  inject,
  input,
  output,
} from '@angular/core';

/**
 * InfiniteScroll — sentinela com IntersectionObserver que emite loadMore.
 * Migração do @shared/components/infinite-scroll para o BDL: estilos via --bdl-*.
 * API preservada. Seletor bdl-infinite-scroll; classe InfiniteScroll.
 */
@Component({
  selector: 'bdl-infinite-scroll',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="scroll-sentinel" #sentinel>
      @if (loading()) {
        <div class="scroll-spinner">
          <div class="spinner"></div>
        </div>
      }
    </div>
  `,
  styleUrl: './infinite-scroll.component.scss',
})
export class InfiniteScroll implements OnInit, OnDestroy {
  readonly loadMore = output<void>();
  readonly loading = input(false);
  readonly threshold = input(0.1);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.loading()) {
          this.loadMore.emit();
        }
      },
      { threshold: this.threshold() },
    );
    const sentinel = this.el.nativeElement.querySelector('.scroll-sentinel');
    if (sentinel) this.observer.observe(sentinel);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
