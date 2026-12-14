import { Injectable, computed, inject, signal } from '@angular/core';
import { SearchQueryService } from '@core/services/search-query.service';
import { AuthFacade } from '@features/identity/application/facades/auth.facade';
import { ProgressTone } from '@shared/ui/progress-bar/progress-bar.component';
import { StatusTone } from '@shared/ui/status-chip/status-chip.component';
import {
  DashboardSummary,
  GroupStatus,
  MemberRole,
  NextPayment,
  NextPayout,
  TransactionDirection,
} from '../../domain/models/dashboard-summary.model';
import { LoadDashboardUseCase } from '../use-cases/load-dashboard.use-case';

export interface DashboardGroupRow {
  readonly id: number;
  readonly name: string;
  readonly memberCount: number;
  readonly status: GroupStatus;
  readonly isDraft: boolean;
  readonly role: MemberRole;
  readonly statusKey: string;
  readonly statusTone: StatusTone;
  readonly collectedAmount: number;
  readonly potAmount: number;
  readonly progressPercent: number;
  readonly progressTone: ProgressTone;
}

export interface DashboardTransactionRow {
  readonly description: string;
  readonly direction: TransactionDirection;
  readonly signedAmount: number;
  readonly date: string;
  readonly groupId: number;
}

export interface MonthChipViewModel {
  readonly label: string;
  readonly isNew: boolean;
}

export type NextCardMode = 'PAY' | 'RECEIVE' | 'NONE';

const TONES: readonly ProgressTone[] = ['green', 'blue', 'purple', 'orange'];

@Injectable({ providedIn: 'root' })
export class DashboardFacade {
  private readonly loadDashboardUseCase = inject(LoadDashboardUseCase);
  private readonly authFacade = inject(AuthFacade);
  private readonly searchQuery = inject(SearchQueryService);

  private readonly _data = signal<DashboardSummary | null>(null);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly data = this._data.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly firstName = computed(() => {
    const full = this.authFacade.user()?.fullName?.trim() ?? '';
    return full.split(/\s+/)[0] || 'Utilisateur';
  });

  readonly groupsCount = computed(() => this._data()?.groupsCount ?? 0);

  readonly totalSavedAmount = computed(() => this._data()?.totalSaved.amount ?? 0);

  readonly thisMonthAmount = computed(() => this._data()?.thisMonth.amount.amount ?? 0);

  readonly monthChip = computed<MonthChipViewModel | null>(() => {
    const summary = this._data()?.thisMonth;
    if (!summary) {
      return null;
    }
    if (summary.changePercent === null) {
      return summary.amount.amount > 0 ? { label: 'Nouveau', isNew: true } : null;
    }
    const sign = summary.changePercent >= 0 ? '+' : '';
    return { label: `${sign}${summary.changePercent}%`, isNew: false };
  });

  readonly nextPayment = computed<NextPayment | null>(() => this._data()?.nextPayment ?? null);

  readonly nextPayout = computed<NextPayout | null>(() => this._data()?.nextPayout ?? null);

  readonly nextCardMode = computed<NextCardMode>(() => {
    if (this.nextPayment() !== null) {
      return 'PAY';
    }
    if (this.nextPayout() !== null) {
      return 'RECEIVE';
    }
    return 'NONE';
  });

  readonly statNextDays = computed<number | null>(() => {
    const pay = this.nextPayment();
    if (pay) {
      return Math.max(0, pay.daysLeft);
    }
    const payout = this.nextPayout();
    return payout ? payout.daysLeft : null;
  });

  readonly groupSummaries = computed<readonly DashboardGroupRow[]>(() => {
    const query = this.searchQuery.query().trim().toLowerCase();
    const groups = this._data()?.groups ?? [];

    return groups
      .filter((g) => !query || g.name.toLowerCase().includes(query))
      .map((g, index) => {
        const collected = g.collectedAmount.amount;
        const pot = g.potAmount.amount;
        const progressPercent = pot > 0 ? Math.min(100, Math.round((collected / pot) * 100)) : 0;

        return {
          id: g.id,
          name: g.name,
          memberCount: g.memberCount,
          status: g.status,
          isDraft: g.status === 'DRAFT',
          role: g.role,
          statusKey: mapGroupStatusKey(g.status),
          statusTone: mapGroupStatusTone(g.status),
          collectedAmount: collected,
          potAmount: pot,
          progressPercent,
          progressTone: TONES[index % TONES.length] ?? 'green',
        };
      });
  });

  readonly recentTransactions = computed<readonly DashboardTransactionRow[]>(() =>
    (this._data()?.recentTransactions ?? []).map((tx) => ({
      description: tx.description,
      direction: tx.direction,
      signedAmount: tx.direction === 'OUT' ? -tx.amount.amount : tx.amount.amount,
      date: tx.date,
      groupId: tx.groupId,
    })),
  );

  readonly progressSummary = computed(() => {
    const p = this._data()?.progress;
    const confirmedTotal = p?.confirmedAmount.amount ?? 0;
    const expectedTotal = p?.expectedAmount.amount ?? 0;
    const remainingTotal = Math.max(0, expectedTotal - confirmedTotal);
    const percentage = p?.percent ?? 0;

    let encouragementKey = 'dashboard.encourageStart';
    if (percentage >= 100 && expectedTotal > 0) {
      encouragementKey = 'dashboard.encourageDone';
    } else if (percentage >= 30) {
      encouragementKey = 'dashboard.encourageMid';
    }

    return {
      confirmedTotal,
      expectedTotal,
      remainingTotal,
      percentage,
      encouragementKey,
    };
  });

  async load(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const summary = await this.loadDashboardUseCase.execute();
      this._data.set(summary);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Erreur lors du chargement');
    } finally {
      this._loading.set(false);
    }
  }
}

function mapGroupStatusKey(status: GroupStatus): string {
  switch (status) {
    case 'ACTIVE':
      return 'status.active';
    case 'COMPLETED':
      return 'status.completed';
    case 'CANCELLED':
      return 'status.cancelled';
    default:
      return 'status.draft';
  }
}

function mapGroupStatusTone(status: GroupStatus): StatusTone {
  switch (status) {
    case 'ACTIVE':
      return 'success';
    case 'COMPLETED':
      return 'info';
    case 'CANCELLED':
      return 'danger';
    default:
      return 'warning';
  }
}
