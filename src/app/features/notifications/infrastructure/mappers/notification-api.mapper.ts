import { Notification } from '../../domain/models/notification.model';
import { NotificationApiResponse } from '../dto/notification-api.dto';

export function mapNotificationApiToDomain(dto: NotificationApiResponse): Notification {
  return {
    id: dto.id,
    type: dto.type,
    title: dto.title,
    message: dto.message,
    groupId: dto.groupId,
    readAt: dto.readAt,
    createdAt: dto.createdAt,
    isRead: dto.read || dto.readAt !== null,
  };
}
