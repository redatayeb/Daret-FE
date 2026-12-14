import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MembershipFacade } from '@features/groups/application/facades/membership.facade';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DashboardFacade } from '../../application/facades/dashboard.facade';
import { Money } from '../../domain/value-objects/money.vo';
import { DashboardPageComponent } from './dashboard-page.component';

describe('DashboardPageComponent', () => {
  const groupsCountSig = signal(0);
  const nextCardModeSig = signal<'PAY' | 'RECEIVE' | 'NONE'>('NONE');
  const nextPaymentSig = signal<{
    groupId: number;
    groupName: string;
    roundNumber: number;
    dueDate: string;
    amount: Money;
    daysLeft: number;
    overdue: boolean;
  } | null>(null);
  const nextPayoutSig = signal<{
    groupId: number;
    groupName: string;
    roundNumber: number;
    expectedDate: string;
    expectedAmount: Money;
    daysLeft: number;
  } | null>(null);

  beforeEach(async () => {
    groupsCountSig.set(0);
    nextCardModeSig.set('NONE');
    nextPaymentSig.set(null);
    nextPayoutSig.set(null);

    await TestBed.configureTestingModule({
      imports: [DashboardPageComponent],
      providers: [
        provideRouter([]),
        {
          provide: MembershipFacade,
          useValue: { leaveGroup: vi.fn() },
        },
        {
          provide: DashboardFacade,
          useValue: {
            load: vi.fn().mockResolvedValue(undefined),
            loading: signal(false),
            error: signal(null),
            firstName: signal('Reda'),
            groupsCount: groupsCountSig,
            totalSavedAmount: signal(0),
            thisMonthAmount: signal(0),
            monthChip: signal(null),
            statNextDays: signal(null),
            nextCardMode: nextCardModeSig,
            nextPayment: nextPaymentSig,
            nextPayout: nextPayoutSig,
            groupSummaries: signal([]),
            recentTransactions: signal([]),
            progressSummary: signal({
              confirmedTotal: 0,
              expectedTotal: 0,
              remainingTotal: 0,
              percentage: 0,
              encouragementKey: 'dashboard.encourageStart',
            }),
          },
        },
      ],
    }).compileComponents();
  });

  it('renders empty state when user has no groups', () => {
    const fixture = TestBed.createComponent(DashboardPageComponent);
    fixture.detectChanges();

    const emptyState = fixture.nativeElement.querySelector(
      '[data-testid="dashboard-empty-state"]',
    ) as HTMLElement | null;
    expect(emptyState).not.toBeNull();
    expect(emptyState?.textContent).toContain('Créer un groupe');
  });

  it('renders PAY message when nextPayment exists and RECEIVE message when only nextPayout exists', () => {
    groupsCountSig.set(1);
    nextCardModeSig.set('PAY');
    nextPaymentSig.set({
      groupId: 1,
      groupName: 'Fes Daret',
      roundNumber: 1,
      dueDate: '2026-12-15',
      amount: Money.of(500, 'MAD'),
      daysLeft: 5,
      overdue: false,
    });

    const fixture = TestBed.createComponent(DashboardPageComponent);
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      '[data-testid="next-action-card"]',
    ) as HTMLElement | null;
    expect(card?.textContent).toContain('Vous devez payer');

    nextCardModeSig.set('RECEIVE');
    nextPaymentSig.set(null);
    nextPayoutSig.set({
      groupId: 1,
      groupName: 'Fes Daret',
      roundNumber: 2,
      expectedDate: '2027-01-15',
      expectedAmount: Money.of(2000, 'MAD'),
      daysLeft: 12,
    });
    fixture.detectChanges();

    expect(card?.textContent).toContain('Vous recevez la cagnotte dans 12 jours');
  });
});
