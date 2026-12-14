import { TestBed } from '@angular/core/testing';
import { AuthFacade } from '@features/identity/application/facades/auth.facade';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DashboardSummary } from '../../domain/models/dashboard-summary.model';
import { DashboardRepository } from '../../domain/ports/dashboard.repository';
import { Money } from '../../domain/value-objects/money.vo';
import { DASHBOARD_REPOSITORY } from '../tokens/dashboard.tokens';
import { DashboardFacade } from './dashboard.facade';

describe('DashboardFacade', () => {
  let facade: DashboardFacade;
  let repositoryMock: DashboardRepository;

  const emptySummary: DashboardSummary = {
    groupsCount: 0,
    totalSaved: Money.zero('MAD'),
    thisMonth: {
      amount: Money.zero('MAD'),
      previousMonthAmount: Money.zero('MAD'),
      changePercent: null,
    },
    nextPayment: null,
    nextPayout: null,
    progress: {
      confirmedAmount: Money.zero('MAD'),
      expectedAmount: Money.zero('MAD'),
      percent: 0,
    },
    groups: [],
    recentTransactions: [],
  };

  beforeEach(() => {
    repositoryMock = {
      getSummary: vi.fn().mockResolvedValue(emptySummary),
    };

    TestBed.configureTestingModule({
      providers: [
        DashboardFacade,
        { provide: DASHBOARD_REPOSITORY, useValue: repositoryMock },
        { provide: AuthFacade, useValue: { user: () => ({ fullName: 'Reda El Amrani' }) } },
      ],
    });

    facade = TestBed.inject(DashboardFacade);
  });

  it('returns null monthChip when amount is 0 and changePercent is null', async () => {
    await facade.load();

    expect(facade.groupsCount()).toBe(0);
    expect(facade.monthChip()).toBeNull();
    expect(facade.nextCardMode()).toBe('NONE');
  });

  it('shows Nouveau chip when thisMonth > 0 and previousMonth is 0, and prioritizes PAY when both exist', async () => {
    vi.mocked(repositoryMock.getSummary).mockResolvedValue({
      ...emptySummary,
      groupsCount: 1,
      thisMonth: {
        amount: Money.of(500, 'MAD'),
        previousMonthAmount: Money.zero('MAD'),
        changePercent: null,
      },
      nextPayment: {
        groupId: 1,
        groupName: 'Test Daret',
        roundNumber: 1,
        dueDate: '2026-12-10',
        amount: Money.of(500, 'MAD'),
        daysLeft: -2,
        overdue: true,
      },
      nextPayout: {
        groupId: 1,
        groupName: 'Test Daret',
        roundNumber: 2,
        expectedDate: '2027-01-10',
        expectedAmount: Money.of(2000, 'MAD'),
        daysLeft: 29,
      },
    });

    await facade.load();

    expect(facade.monthChip()).toEqual({ label: 'Nouveau', isNew: true });
    expect(facade.nextCardMode()).toBe('PAY');
    expect(facade.nextPayment()?.overdue).toBe(true);
    expect(facade.nextPayout()?.expectedAmount.amount).toBe(2000);
  });

  it('uses RECEIVE mode when only nextPayout exists', async () => {
    vi.mocked(repositoryMock.getSummary).mockResolvedValue({
      ...emptySummary,
      groupsCount: 1,
      nextPayment: null,
      nextPayout: {
        groupId: 1,
        groupName: 'Test Daret',
        roundNumber: 2,
        expectedDate: '2027-01-10',
        expectedAmount: Money.of(2000, 'MAD'),
        daysLeft: 12,
      },
    });

    await facade.load();

    expect(facade.nextCardMode()).toBe('RECEIVE');
    expect(facade.statNextDays()).toBe(12);
  });
});
