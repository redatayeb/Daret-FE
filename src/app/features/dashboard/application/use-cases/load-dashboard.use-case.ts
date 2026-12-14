import { Injectable, inject } from '@angular/core';
import { DashboardSummary } from '../../domain/models/dashboard-summary.model';
import { DASHBOARD_REPOSITORY } from '../tokens/dashboard.tokens';

@Injectable({ providedIn: 'root' })
export class LoadDashboardUseCase {
  private readonly repository = inject(DASHBOARD_REPOSITORY);

  async execute(): Promise<DashboardSummary> {
    return this.repository.getSummary();
  }
}
