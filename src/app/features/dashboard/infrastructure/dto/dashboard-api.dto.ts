import {
  GroupStatus,
  MemberRole,
  TransactionDirection,
  TransactionType,
} from '../../domain/models/dashboard-summary.model';

export interface MonthlySavingsApiDto {
  readonly amount: number;
  readonly previousMonthAmount: number;
  readonly changePercent: number | null;
}

export interface NextPaymentApiDto {
  readonly groupId: number;
  readonly groupName: string;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly amount: number;
  readonly daysLeft: number;
  readonly overdue: boolean;
}

export interface NextPayoutApiDto {
  readonly groupId: number;
  readonly groupName: string;
  readonly roundNumber: number;
  readonly expectedDate: string;
  readonly expectedAmount: number;
  readonly daysLeft: number;
}

export interface ProgressApiDto {
  readonly confirmedAmount: number;
  readonly expectedAmount: number;
  readonly percent: number;
}

export interface DashboardGroupApiDto {
  readonly id: number;
  readonly name: string;
  readonly memberCount: number;
  readonly status: GroupStatus;
  readonly role: MemberRole;
  readonly collectedAmount: number;
  readonly potAmount: number;
}

export interface DashboardTransactionApiDto {
  readonly type: TransactionType;
  readonly description: string;
  readonly amount: number;
  readonly direction: TransactionDirection;
  readonly date: string;
  readonly groupId: number;
}

export interface DashboardApiResponse {
  readonly groupsCount: number;
  readonly totalSaved: number;
  readonly thisMonth: MonthlySavingsApiDto;
  readonly nextPayment: NextPaymentApiDto | null;
  readonly nextPayout: NextPayoutApiDto | null;
  readonly progress: ProgressApiDto;
  readonly groups: readonly DashboardGroupApiDto[];
  readonly recentTransactions: readonly DashboardTransactionApiDto[];
}
