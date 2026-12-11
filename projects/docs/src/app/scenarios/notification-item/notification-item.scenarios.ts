import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { NotificationItem, Notification } from '@epogram/bdl/notification-item';

/** Cenários do NotificationItem — lida e não lida (com e sem avatar). */
@Component({
  selector: 'bdl-s-notification-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NotificationItem],
  template: `<div style="display:flex;flex-direction:column;gap:8px;padding:16px;max-width:440px">
    <bdl-notification-item [notification]="unread" />
    <bdl-notification-item [notification]="read" />
  </div>`,
})
export class NotificationItemScenario {
  private readonly now = Date.now();
  protected readonly unread: Notification = {
    id: '1',
    type: 'new_follower',
    message: 'started following you.',
    isRead: false,
    createdAt: new Date(this.now - 5 * 60000).toISOString(),
    actor: {
      id: 'u1',
      username: 'ana.silva',
      displayName: 'Ana Silva',
      avatarUrl: 'https://i.pravatar.cc/48?u=ana',
    },
  };
  protected readonly read: Notification = {
    id: '2',
    type: 'pin_saved',
    message: 'saved your pin.',
    isRead: true,
    createdAt: new Date(this.now - 60 * 60000).toISOString(),
    actor: { id: 'u2', username: 'carlos.dev', displayName: 'Carlos Dev' },
    pin: {
      id: 'p1',
      imageUrl: 'https://picsum.photos/seed/sg1/60/80',
      title: 'Design inspiration',
    },
  };
}
