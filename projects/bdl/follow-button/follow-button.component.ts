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
 * FollowButton — botão Seguir/Seguindo (marca Epogram). Migração do componente
 * @shared/components/follow-button para o Base Design Language: estilos via tokens
 * --bdl-* (cor de marca em --bdl-destaque). API pública preservada.
 * Seletor bdl-follow-button; classe FollowButton.
 */
@Component({
  selector: 'bdl-follow-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule],
  template: `
    <button class="follow-btn" [class.following]="isFollowing()" (click)="toggle()">
      {{ isFollowing() ? ('profile.following_btn' | translate) : ('profile.follow' | translate) }}
    </button>
  `,
  styleUrl: './follow-button.component.scss',
})
export class FollowButton implements OnInit {
  readonly initialFollowing = input(false);
  readonly followChange = output<boolean>();

  readonly isFollowing = signal(false);

  ngOnInit(): void {
    this.isFollowing.set(this.initialFollowing());
  }

  toggle(): void {
    this.isFollowing.update((v) => !v);
    this.followChange.emit(this.isFollowing());
  }
}
