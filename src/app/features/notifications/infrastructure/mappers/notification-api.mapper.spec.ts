import { describe, expect, it } from 'vitest';
import { NotificationApiResponse } from '../dto/notification-api.dto';
import { mapNotificationApiToDomain } from './notification-api.mapper';

describe('mapNotificationApiToDomain', () => {
  it('maps API DTO to Notification domain entity', () => {
    const dto: NotificationApiResponse = {
      id: 5,
      type: 'PAYMENT_CONFIRMED',
      title: 'Paiement confirmé',
      message: 'Votre cotisation a été confirmée.',
      groupId: 12,
      referenceId: 40,
      readAt: null,
      createdAt: '2026-12-02T10:00:00Z',
      read: false,
    };

    const result = mapNotificationApiToDomain(dto);

    expect(result.id).toBe(5);
    expect(result.type).toBe('PAYMENT_CONFIRMED');
    expect(result.groupId).toBe(12);
    expect(result.isRead).toBe(false);
  });
});
