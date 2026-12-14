import { DOCUMENT } from '@angular/common';
import { Injectable, OnDestroy, computed, inject, signal } from '@angular/core';
import { Subscription, filter, fromEvent, timer } from 'rxjs';
import { Notification } from '../../domain/models/notification.model';
import { NOTIFICATION_REPOSITORY } from '../tokens/notifications.tokens';

const POLL_INTERVAL_MS = 30_000;
const PAGE_SIZE = 20;

@Injectable({ providedIn: 'root' })
export class NotificationsFacade implements OnDestroy {
  private readonly repository = inject(NOTIFICATION_REPOSITORY);
  private readonly document = inject(DOCUMENT);

  private readonly _notifications = signal<readonly Notification[]>([]);
  private readonly _unreadCount = signal(0);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);
  private readonly _hasMore = signal(false);
  private readonly _currentPage = signal(0);

  private pollSub: Subscription | null = null;
  private visibilitySub: Subscription | null = null;

  readonly notifications = this._notifications.asReadonly();
  readonly unreadCount = this._unreadCount.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly hasMore = this._hasMore.asReadonly();

  readonly latestFive = computed(() => this._notifications().slice(0, 5));
  readonly badgeLabel = computed(() => {
    const count = this._unreadCount();
    if (count <= 0) {
      return '';
    }
    return count > 9 ? '9+' : String(count);
  });

  async load(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const [page, count] = await Promise.all([
        this.repository.list(0, PAGE_SIZE),
        this.repository.unreadCount(),
      ]);
      this._notifications.set(page.items);
      this._hasMore.set(page.hasMore);
      this._currentPage.set(page.page);
      this._unreadCount.set(count);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Erreur de chargement');
    } finally {
      this._loading.set(false);
    }
  }

  async loadMore(): Promise<void> {
    if (!this._hasMore() || this._loading()) {
      return;
    }
    this._loading.set(true);
    try {
      const nextPage = this._currentPage() + 1;
      const page = await this.repository.list(nextPage, PAGE_SIZE);
      this._notifications.update((current) => [...current, ...page.items]);
      this._hasMore.set(page.hasMore);
      this._currentPage.set(page.page);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Erreur de chargement');
    } finally {
      this._loading.set(false);
    }
  }

  async refreshUnreadCount(): Promise<void> {
    try {
      const count = await this.repository.unreadCount();
      this._unreadCount.set(count);
    } catch {
      // Keep previous count if background poll fails
    }
  }

  async markRead(id: number): Promise<void> {
    const previousList = this._notifications();
    const previousCount = this._unreadCount();
    const target = previousList.find((n) => n.id === id);
    if (!target || target.isRead) {
      return;
    }

    const nowIso = new Date().toISOString();
    this._notifications.update((items) =>
      items.map((n) => (n.id === id ? { ...n, isRead: true, readAt: nowIso } : n)),
    );
    this._unreadCount.set(Math.max(0, previousCount - 1));

    try {
      const updated = await this.repository.markRead(id);
      this._notifications.update((items) => items.map((n) => (n.id === id ? updated : n)));
    } catch (err) {
      this._notifications.set(previousList);
      this._unreadCount.set(previousCount);
      this._error.set(err instanceof Error ? err.message : 'Action impossible');
    }
  }

  async markAllRead(): Promise<void> {
    const previousList = this._notifications();
    const previousCount = this._unreadCount();
    const nowIso = new Date().toISOString();

    this._notifications.update((items) =>
      items.map((n) => (n.isRead ? n : { ...n, isRead: true, readAt: nowIso })),
    );
    this._unreadCount.set(0);

    try {
      await this.repository.markAllRead();
    } catch (err) {
      this._notifications.set(previousList);
      this._unreadCount.set(previousCount);
      this._error.set(err instanceof Error ? err.message : 'Action impossible');
    }
  }

  async remove(id: number): Promise<void> {
    const previousList = this._notifications();
    const previousCount = this._unreadCount();
    const target = previousList.find((n) => n.id === id);

    this._notifications.update((items) => items.filter((n) => n.id !== id));
    if (target && !target.isRead) {
      this._unreadCount.set(Math.max(0, previousCount - 1));
    }

    try {
      await this.repository.delete(id);
    } catch (err) {
      this._notifications.set(previousList);
      this._unreadCount.set(previousCount);
      this._error.set(err instanceof Error ? err.message : 'Suppression impossible');
    }
  }

  startPolling(): void {
    if (this.pollSub) {
      return;
    }

    this.pollSub = timer(0, POLL_INTERVAL_MS)
      .pipe(filter(() => this.document.visibilityState !== 'hidden'))
      .subscribe(() => {
        void this.refreshUnreadCount();
      });

    this.visibilitySub = fromEvent(this.document, 'visibilitychange')
      .pipe(filter(() => this.document.visibilityState === 'visible'))
      .subscribe(() => {
        void this.refreshUnreadCount();
      });
  }

  stopPolling(): void {
    this.pollSub?.unsubscribe();
    this.pollSub = null;
    this.visibilitySub?.unsubscribe();
    this.visibilitySub = null;
    this._notifications.set([]);
    this._unreadCount.set(0);
    this._hasMore.set(false);
    this._currentPage.set(0);
  }

  ngOnDestroy(): void {
    this.stopPolling();
  }
}
