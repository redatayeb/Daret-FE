import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Notification } from '../../domain/models/notification.model';
import { NotificationRepository } from '../../domain/ports/notification.repository';
import { NOTIFICATION_REPOSITORY } from '../tokens/notifications.tokens';
import { NotificationsFacade } from './notifications.facade';

describe('NotificationsFacade', () => {
  let facade: NotificationsFacade;
  let repositoryMock: NotificationRepository;

  const sample: Notification[] = [
    {
      id: 1,
      type: 'PAYMENT_DECLARED',
      title: 'Paiement déclaré',
      message: 'Karim a déclaré un paiement',
      groupId: 10,
      readAt: null,
      createdAt: '2026-12-02T10:00:00Z',
      isRead: false,
    },
    {
      id: 2,
      type: 'GROUP_STARTED',
      title: 'Groupe démarré',
      message: 'Le groupe a démarré',
      groupId: 10,
      readAt: '2026-12-02T09:00:00Z',
      createdAt: '2026-12-02T08:00:00Z',
      isRead: true,
    },
  ];

  beforeEach(() => {
    vi.useFakeTimers();

    repositoryMock = {
      list: vi.fn().mockResolvedValue({
        items: sample,
        hasMore: false,
        page: 0,
        totalElements: 2,
      }),
      unreadCount: vi.fn().mockResolvedValue(1),
      markRead: vi.fn().mockResolvedValue({ ...sample[0], isRead: true, readAt: '2026-12-02T11:00:00Z' }),
      markAllRead: vi.fn().mockResolvedValue(undefined),
      delete: vi.fn().mockResolvedValue(undefined),
    };

    TestBed.configureTestingModule({
      providers: [
        NotificationsFacade,
        { provide: NOTIFICATION_REPOSITORY, useValue: repositoryMock },
      ],
    });

    facade = TestBed.inject(NotificationsFacade);
  });

  afterEach(() => {
    facade.stopPolling();
    vi.useRealTimers();
  });

  it('computes badgeLabel including 9+ above 9', async () => {
    vi.mocked(repositoryMock.unreadCount).mockResolvedValue(12);
    await facade.refreshUnreadCount();

    expect(facade.unreadCount()).toBe(12);
    expect(facade.badgeLabel()).toBe('9+');
  });

  it('performs optimistic markRead and rolls back on error', async () => {
    await facade.load();
    expect(facade.unreadCount()).toBe(1);

    vi.mocked(repositoryMock.markRead).mockRejectedValueOnce(new Error('Network error'));
    await facade.markRead(1);

    expect(facade.unreadCount()).toBe(1);
    expect(facade.notifications()[0]?.isRead).toBe(false);
    expect(facade.error()).toBe('Network error');
  });

  it('performs optimistic remove and rolls back on error', async () => {
    await facade.load();
    expect(facade.notifications()).toHaveLength(2);

    vi.mocked(repositoryMock.delete).mockRejectedValueOnce(new Error('Delete failed'));
    await facade.remove(1);

    expect(facade.notifications()).toHaveLength(2);
    expect(facade.unreadCount()).toBe(1);
  });

  it('polls unreadCount every 30 seconds and stops on stopPolling', async () => {
    facade.startPolling();
    await vi.advanceTimersByTimeAsync(0);
    expect(repositoryMock.unreadCount).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(30_000);
    expect(repositoryMock.unreadCount).toHaveBeenCalledTimes(2);

    facade.stopPolling();
    await vi.advanceTimersByTimeAsync(30_000);
    expect(repositoryMock.unreadCount).toHaveBeenCalledTimes(2);
  });
});
