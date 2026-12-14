import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { NotificationsFacade } from '@features/notifications/application/facades/notifications.facade';
import {
  Notification,
  NotificationType,
} from '@features/notifications/domain/models/notification.model';
import { RelativeTimePipe } from '@shared/pipes/relative-time.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { CardComponent } from '@shared/ui/card/card.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';

interface NotificationGroup {
  readonly label: string;
  readonly items: readonly Notification[];
}

@Component({
  selector: 'app-notifications-page',
  imports: [
    MatButtonModule,
    MatIconModule,
    TranslatePipe,
    RelativeTimePipe,
    CardComponent,
    EmptyStateComponent,
    SkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notifications-page.component.html',
  styleUrl: './notifications-page.component.scss',
})
export class NotificationsPageComponent implements OnInit {
  private readonly router = inject(Router);
  protected readonly facade = inject(NotificationsFacade);

  protected readonly groupedNotifications = computed<readonly NotificationGroup[]>(() => {
    const items = this.facade.notifications();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const todayList: Notification[] = [];
    const yesterdayList: Notification[] = [];
    const olderList: Notification[] = [];

    for (const item of items) {
      const d = new Date(item.createdAt);
      d.setHours(0, 0, 0, 0);
      if (d.getTime() === today.getTime()) {
        todayList.push(item);
      } else if (d.getTime() === yesterday.getTime()) {
        yesterdayList.push(item);
      } else {
        olderList.push(item);
      }
    }

    const groups: NotificationGroup[] = [];
    if (todayList.length > 0) {
      groups.push({ label: "Aujourd'hui", items: todayList });
    }
    if (yesterdayList.length > 0) {
      groups.push({ label: 'Hier', items: yesterdayList });
    }
    if (olderList.length > 0) {
      groups.push({ label: 'Plus ancien', items: olderList });
    }
    return groups;
  });

  ngOnInit(): void {
    void this.facade.load();
  }

  protected async onSelect(item: Notification): Promise<void> {
    if (!item.isRead) {
      await this.facade.markRead(item.id);
    }
    if (item.groupId !== null) {
      await this.router.navigate(['/groups', item.groupId]);
    }
  }

  protected onDelete(event: Event, id: number): void {
    event.stopPropagation();
    void this.facade.remove(id);
  }

  protected iconFor(type: NotificationType): string {
    switch (type) {
      case 'PAYMENT_DECLARED':
        return 'receipt_long';
      case 'PAYMENT_CONFIRMED':
        return 'check_circle';
      case 'PAYMENT_REJECTED':
        return 'cancel';
      case 'ROUND_CLOSED':
        return 'task_alt';
      case 'PAYOUT_RECEIVED':
        return 'account_balance_wallet';
      case 'GROUP_STARTED':
        return 'play_circle';
      case 'MEMBER_JOINED':
        return 'person_add';
      case 'PAYMENT_REMINDER':
        return 'schedule';
      case 'PAYMENT_OVERDUE':
        return 'warning';
    }
  }

  protected toneFor(type: NotificationType): 'green' | 'blue' | 'orange' | 'red' {
    switch (type) {
      case 'PAYMENT_CONFIRMED':
      case 'PAYOUT_RECEIVED':
      case 'ROUND_CLOSED':
        return 'green';
      case 'PAYMENT_DECLARED':
      case 'GROUP_STARTED':
      case 'MEMBER_JOINED':
        return 'blue';
      case 'PAYMENT_REMINDER':
        return 'orange';
      case 'PAYMENT_REJECTED':
      case 'PAYMENT_OVERDUE':
        return 'red';
    }
  }
}
