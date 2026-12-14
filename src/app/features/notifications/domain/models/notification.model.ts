export type NotificationType =
  | 'PAYMENT_DECLARED'
  | 'PAYMENT_CONFIRMED'
  | 'PAYMENT_REJECTED'
  | 'ROUND_CLOSED'
  | 'PAYOUT_RECEIVED'
  | 'GROUP_STARTED'
  | 'MEMBER_JOINED'
  | 'PAYMENT_REMINDER'
  | 'PAYMENT_OVERDUE';

export interface Notification {
  readonly id: number;
  readonly type: NotificationType;
  readonly title: string;
  readonly message: string;
  readonly groupId: number | null;
  readonly readAt: string | null;
  readonly createdAt: string;
  readonly isRead: boolean;
}

export interface NotificationPage {
  readonly items: readonly Notification[];
  readonly hasMore: boolean;
  readonly page: number;
  readonly totalElements: number;
}
