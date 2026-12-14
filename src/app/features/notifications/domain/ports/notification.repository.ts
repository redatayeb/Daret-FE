import { Notification, NotificationPage } from '../models/notification.model';

export interface NotificationRepository {
  list(page?: number, size?: number, unreadOnly?: boolean): Promise<NotificationPage>;
  unreadCount(): Promise<number>;
  markRead(id: number): Promise<Notification>;
  markAllRead(): Promise<void>;
  delete(id: number): Promise<void>;
}
