import { InjectionToken } from '@angular/core';
import { NotificationRepository } from '../../domain/ports/notification.repository';

export const NOTIFICATION_REPOSITORY = new InjectionToken<NotificationRepository>(
  'NOTIFICATION_REPOSITORY',
);
