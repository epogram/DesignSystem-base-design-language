import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  OnInit,
  input,
  output,
  signal,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

/**
 * ButtonLike — botão Curtir (ícone + contador). Migração do
 * @shared/components/button-like para o BDL: estilos via --bdl-* (marca em
 * --bdl-destaque). API preservada. Seletor bdl-button-like; classe ButtonLike.
 */
@Component({
  selector: 'bdl-button-like',
  imports: [TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <button
      class="btn-like flex align-center justify-center radius-5"
      [class.btn-like--active]="isLiked()"
      type="button"
      [attr.aria-pressed]="isLiked()"
      [attr.aria-label]="(isLiked() ? 'bdl.unlike' : 'bdl.like') | translate"
      (click)="toggle()"
    >
      <span class="material-symbols-rounded btn-like__icon">favorite</span>
      <span class="btn-like__count">{{ count() }}</span>
    </button>
  `,
  styleUrl: './button-like.component.scss',
})
export class ButtonLike implements OnInit {
  readonly liked = input(false);
  readonly count = input(0);

  readonly likedChange = output<boolean>();

  readonly isLiked = signal(false);

  ngOnInit(): void {
    this.isLiked.set(this.liked());
  }

  toggle(): void {
    this.isLiked.update((v) => !v);
    this.likedChange.emit(this.isLiked());
  }

  enable(): void {}
  disable(): void {}

  resetToInitialState(): void {
    this.isLiked.set(this.liked());
  }

  isRequired(): boolean {
    return false;
  }
}
