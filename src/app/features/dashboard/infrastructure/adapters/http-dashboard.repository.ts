import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';
import { DashboardSummary } from '../../domain/models/dashboard-summary.model';
import { DashboardRepository } from '../../domain/ports/dashboard.repository';
import { DashboardApiResponse } from '../dto/dashboard-api.dto';
import { mapDashboardApiToDomain } from '../mappers/dashboard-api.mapper';

@Injectable()
export class HttpDashboardRepository implements DashboardRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async getSummary(): Promise<DashboardSummary> {
    const dto = await firstValueFrom(
      this.http.get<DashboardApiResponse>(`${this.apiBaseUrl}/me/dashboard`),
    );
    return mapDashboardApiToDomain(dto);
  }
}
