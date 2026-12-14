import { Money } from '../value-objects/money.vo';

export type GroupStatus = 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
export type MemberRole = 'ORGANIZER' | 'MEMBER';
export type TransactionType = 'CONTRIBUTION' | 'PAYOUT';
export type TransactionDirection = 'OUT' | 'IN';

export interface MonthlySavings {
  readonly amount: Money;
  readonly previousMonthAmount: Money;
  readonly changePercent: number | null;
}

export interface NextPayment {
  readonly groupId: number;
  readonly groupName: string;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly amount: Money;
  readonly daysLeft: number;
  readonly overdue: boolean;
}

export interface NextPayout {
  readonly groupId: number;
  readonly groupName: string;
  readonly roundNumber: number;
  readonly expectedDate: string;
  readonly expectedAmount: Money;
  readonly daysLeft: number;
}

export interface DashboardProgress {
  readonly confirmedAmount: Money;
  readonly expectedAmount: Money;
  readonly percent: number;
}

export interface DashboardGroupSummary {
  readonly id: number;
  readonly name: string;
  readonly memberCount: number;
  readonly status: GroupStatus;
  readonly role: MemberRole;
  readonly collectedAmount: Money;
  readonly potAmount: Money;
}

export interface DashboardTransaction {
  readonly type: TransactionType;
  readonly description: string;
  readonly amount: Money;
  readonly direction: TransactionDirection;
  readonly date: string;
  readonly groupId: number;
}

export interface DashboardSummary {
  readonly groupsCount: number;
  readonly totalSaved: Money;
  readonly thisMonth: MonthlySavings;
  readonly nextPayment: NextPayment | null;
  readonly nextPayout: NextPayout | null;
  readonly progress: DashboardProgress;
  readonly groups: readonly DashboardGroupSummary[];
  readonly recentTransactions: readonly DashboardTransaction[];
}
