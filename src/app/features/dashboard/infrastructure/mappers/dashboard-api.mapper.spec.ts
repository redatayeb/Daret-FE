import { describe, expect, it } from 'vitest';
import { DashboardApiResponse } from '../dto/dashboard-api.dto';
import { mapDashboardApiToDomain } from './dashboard-api.mapper';

describe('mapDashboardApiToDomain', () => {
  it('maps API response DTO into DashboardSummary with Money value objects', () => {
    const dto: DashboardApiResponse = {
      groupsCount: 1,
      totalSaved: 1500,
      thisMonth: {
        amount: 500,
        previousMonthAmount: 0,
        changePercent: null,
      },
      nextPayment: {
        groupId: 10,
        groupName: 'Fes Daret',
        roundNumber: 2,
        dueDate: '2026-12-15',
        amount: 500,
        daysLeft: 13,
        overdue: false,
      },
      nextPayout: null,
      progress: {
        confirmedAmount: 1500,
        expectedAmount: 3000,
        percent: 50,
      },
      groups: [
        {
          id: 10,
          name: 'Fes Daret',
          memberCount: 4,
          status: 'ACTIVE',
          role: 'MEMBER',
          collectedAmount: 1500,
          potAmount: 2000,
        },
      ],
      recentTransactions: [
        {
          type: 'CONTRIBUTION',
          description: 'Cotisation "Fes Daret" — Tour #1',
          amount: 500,
          direction: 'OUT',
          date: '2026-12-01T10:00:00Z',
          groupId: 10,
        },
      ],
    };

    const result = mapDashboardApiToDomain(dto);

    expect(result.totalSaved.amount).toBe(1500);
    expect(result.totalSaved.currency).toBe('MAD');
    expect(result.thisMonth.changePercent).toBeNull();
    expect(result.nextPayment?.amount.amount).toBe(500);
    expect(result.nextPayout).toBeNull();
    expect(result.groups[0]?.potAmount.amount).toBe(2000);
    expect(result.recentTransactions[0]?.direction).toBe('OUT');
  });
});
