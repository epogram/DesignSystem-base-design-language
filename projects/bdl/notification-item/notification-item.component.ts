import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { tr } from '@epogram/bdl';

export type NotificationType =
  | 'new_follower'
  | 'pin_saved'
  | 'pin_comment'
  | 'board_follow'
  | 'mention'
  | 'pin_react';

export interface NotificationActor {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
}

export interface NotificationPin {
  id: string;
  imageUrl: string;
  title?: string;
}

export interface NotificationBoard {
  id: string;
  name: string;
  coverImageUrl?: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
  actor?: NotificationActor;
  pin?: NotificationPin;
  board?: NotificationBoard;
}

const NOTIF_ICONS: Record<NotificationType, string> = {
  new_follower: 'person_add',
  pin_saved: 'bookmark_added',
  pin_comment: 'chat_bubble',
  board_follow: 'bookmarks',
  mention: 'alternate_email',
  pin_react: 'favorite',
};

/**
 * NotificationItem — item de notificação (avatar/ícone, texto, thumb, não-lida).
 * Migração do @shared/components/notification-item para o BDL: estilos via --bdl-*
 * (marca em --bdl-destaque). API preservada. Seletor bdl-notification-item; classe NotificationItem.
 */
@Component({
  selector: 'bdl-notification-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TranslateModule, RouterLink],
  template: `
    <div
      class="notif-item"
      [class.notif-item--unread]="!notification().isRead"
      (click)="read.emit(notification().id)"
      role="listitem"
      [attr.aria-label]="notification().message"
    >
      <div class="notif-item__avatar-wrap">
        @if (notification().actor?.avatarUrl) {
          <img
            [src]="notification().actor!.avatarUrl"
            [alt]="notification().actor!.displayName"
            class="notif-item__avatar"
            loading="lazy"
          />
        } @else {
          <div class="notif-item__icon-avatar" aria-hidden="true">
            <span class="material-symbols-rounded">{{ icon() }}</span>
          </div>
        }
        <div class="notif-item__type-badge" aria-hidden="true">
          <span class="material-symbols-rounded">{{ icon() }}</span>
        </div>
      </div>

      <div class="notif-item__content">
        <p class="notif-item__text">
          @if (notification().actor) {
            <strong>{{ notification().actor!.displayName }}</strong>
          }
          {{ notification().message }}
        </p>
        <span class="notif-item__time">{{ timeAgo(notification().createdAt) }}</span>
      </div>

      @if (notification().pin?.imageUrl) {
        <a
          [routerLink]="['/pin', notification().pin!.id]"
          class="notif-item__thumb"
          (click)="$event.stopPropagation()"
          [attr.aria-label]="notification().pin?.title || ('bdl.notification.viewPin' | translate)"
        >
          <img
            [src]="notification().pin!.imageUrl"
            [alt]="notification().pin?.title || ''"
            loading="lazy"
          />
        </a>
      }

      @if (notification().board?.coverImageUrl && !notification().pin) {
        <div class="notif-item__thumb">
          <img
            [src]="notification().board!.coverImageUrl!"
            [alt]="notification().board?.name || ''"
            loading="lazy"
          />
        </div>
      }

      @if (!notification().isRead) {
        <div class="notif-item__unread-dot" [attr.aria-label]="'bdl.notification.unread' | translate"></div>
      }
    </div>
  `,
  styleUrl: './notification-item.component.scss',
})
export class NotificationItem {
  readonly notification = input.required<Notification>();
  readonly read = output<string>();

  icon(): string {
    return NOTIF_ICONS[this.notification().type] ?? 'notifications';
  }

  timeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return tr('bdl.now');
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    return `${Math.floor(hrs / 24)}d`;
  }

  enable(): void {}
  disable(): void {}
  resetToInitialState(): void {}
  isRequired(): boolean {
    return false;
  }
}
