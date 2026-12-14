import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';
import { Notification, NotificationPage } from '../../domain/models/notification.model';
import { NotificationRepository } from '../../domain/ports/notification.repository';
import {
  NotificationApiResponse,
  NotificationPageApiResponse,
  UnreadCountApiResponse,
} from '../dto/notification-api.dto';
import { mapNotificationApiToDomain } from '../mappers/notification-api.mapper';

@Injectable()
export class HttpNotificationRepository implements NotificationRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async list(page = 0, size = 20, unreadOnly = false): Promise<NotificationPage> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('unreadOnly', unreadOnly);
    const dto = await firstValueFrom(
      this.http.get<NotificationPageApiResponse>(`${this.apiBaseUrl}/notifications`, { params }),
    );
    return {
      items: dto.content.map(mapNotificationApiToDomain),
      hasMore: !dto.last,
      page: dto.number,
      totalElements: dto.totalElements,
    };
  }

  async unreadCount(): Promise<number> {
    const dto = await firstValueFrom(
      this.http.get<UnreadCountApiResponse>(`${this.apiBaseUrl}/notifications/unread-count`),
    );
    return dto.count;
  }

  async markRead(id: number): Promise<Notification> {
    const dto = await firstValueFrom(
      this.http.post<NotificationApiResponse>(`${this.apiBaseUrl}/notifications/${id}/read`, {}),
    );
    return mapNotificationApiToDomain(dto);
  }

  async markAllRead(): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(`${this.apiBaseUrl}/notifications/read-all`, {}),
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(
      this.http.delete<void>(`${this.apiBaseUrl}/notifications/${id}`),
    );
  }
}
