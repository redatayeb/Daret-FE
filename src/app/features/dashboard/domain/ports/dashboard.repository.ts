import { DashboardSummary } from '../models/dashboard-summary.model';

export interface DashboardRepository {
  getSummary(): Promise<DashboardSummary>;
}
