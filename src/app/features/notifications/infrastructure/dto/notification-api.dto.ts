import { NotificationType } from '../../domain/models/notification.model';

export interface NotificationApiResponse {
  readonly id: number;
  readonly type: NotificationType;
  readonly title: string;
  readonly message: string;
  readonly groupId: number | null;
  readonly referenceId: number | null;
  readonly readAt: string | null;
  readonly createdAt: string;
  readonly read: boolean;
}

export interface NotificationPageApiResponse {
  readonly content: readonly NotificationApiResponse[];
  readonly number: number;
  readonly last: boolean;
  readonly totalElements: number;
}

export interface UnreadCountApiResponse {
  readonly count: number;
}
