import { DashboardSummary } from '../../domain/models/dashboard-summary.model';
import { Money } from '../../domain/value-objects/money.vo';
import { DashboardApiResponse } from '../dto/dashboard-api.dto';

export function mapDashboardApiToDomain(dto: DashboardApiResponse): DashboardSummary {
  return {
    groupsCount: dto.groupsCount,
    totalSaved: Money.of(dto.totalSaved, 'MAD'),
    thisMonth: {
      amount: Money.of(dto.thisMonth.amount, 'MAD'),
      previousMonthAmount: Money.of(dto.thisMonth.previousMonthAmount, 'MAD'),
      changePercent: dto.thisMonth.changePercent,
    },
    nextPayment: dto.nextPayment
      ? {
          groupId: dto.nextPayment.groupId,
          groupName: dto.nextPayment.groupName,
          roundNumber: dto.nextPayment.roundNumber,
          dueDate: dto.nextPayment.dueDate,
          amount: Money.of(dto.nextPayment.amount, 'MAD'),
          daysLeft: dto.nextPayment.daysLeft,
          overdue: dto.nextPayment.overdue,
        }
      : null,
    nextPayout: dto.nextPayout
      ? {
          groupId: dto.nextPayout.groupId,
          groupName: dto.nextPayout.groupName,
          roundNumber: dto.nextPayout.roundNumber,
          expectedDate: dto.nextPayout.expectedDate,
          expectedAmount: Money.of(dto.nextPayout.expectedAmount, 'MAD'),
          daysLeft: dto.nextPayout.daysLeft,
        }
      : null,
    progress: {
      confirmedAmount: Money.of(dto.progress.confirmedAmount, 'MAD'),
      expectedAmount: Money.of(dto.progress.expectedAmount, 'MAD'),
      percent: dto.progress.percent,
    },
    groups: dto.groups.map((g) => ({
      id: g.id,
      name: g.name,
      memberCount: g.memberCount,
      status: g.status,
      role: g.role,
      collectedAmount: Money.of(g.collectedAmount, 'MAD'),
      potAmount: Money.of(g.potAmount, 'MAD'),
    })),
    recentTransactions: dto.recentTransactions.map((tx) => ({
      type: tx.type,
      description: tx.description,
      amount: Money.of(tx.amount, 'MAD'),
      direction: tx.direction,
      date: tx.date,
      groupId: tx.groupId,
    })),
  };
}
