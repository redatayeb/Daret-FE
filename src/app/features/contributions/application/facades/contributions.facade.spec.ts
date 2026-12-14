import { TestBed } from '@angular/core/testing';
import { NotificationService } from '@core/services/notification.service';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Contribution } from '../../domain/models/contribution.model';
import { ContributionRepository } from '../../domain/ports/contribution.repository';
import { Money } from '../../domain/value-objects/money.vo';
import { PaymentProof } from '../../domain/value-objects/payment-proof.vo';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';
import { ContributionsFacade } from './contributions.facade';

describe('ContributionsFacade', () => {
  let facade: ContributionsFacade;
  let repositoryMock: ContributionRepository;

  const sampleContributions: Contribution[] = [
    {
      id: 1,
      roundId: 10,
      roundNumber: 1,
      dueDate: '2026-12-01',
      member: {
        id: 100,
        userId: 1,
        fullName: 'Amina',
        email: 'a@example.com',
        role: 'ORGANIZER',
        payoutOrder: 1,
      },
      amount: Money.of(500, 'MAD'),
      status: 'CONFIRMED',
      late: false,
      note: null,
      paymentDate: '2026-12-01',
      confirmedAt: '2026-12-01T10:00:00Z',
    },
    {
      id: 2,
      roundId: 10,
      roundNumber: 1,
      dueDate: '2026-12-01',
      member: {
        id: 101,
        userId: 2,
        fullName: 'Karim',
        email: 'k@example.com',
        role: 'MEMBER',
        payoutOrder: 2,
      },
      amount: Money.of(500, 'MAD'),
      status: 'DECLARED',
      late: true,
      note: 'Bank transfer',
      paymentDate: '2026-12-02',
      confirmedAt: null,
    },
  ];

  beforeEach(() => {
    repositoryMock = {
      listRoundContributions: vi.fn().mockResolvedValue(sampleContributions),
      listMyContributions: vi.fn().mockResolvedValue(sampleContributions),
      declare: vi.fn(),
      confirm: vi.fn().mockResolvedValue({
        ...sampleContributions[1],
        status: 'CONFIRMED',
        late: false,
      }),
      reject: vi.fn(),
      closeRound: vi.fn().mockResolvedValue(undefined),
      uploadProof: vi.fn().mockImplementation(async (_id, _file, onProgress) => {
        onProgress?.(60);
        return PaymentProof.of({
          filename: 'receipt.png',
          contentType: 'image/png',
          size: 1024,
          uploadedAt: '2026-12-07T14:00:00Z',
        });
      }),
      downloadProof: vi.fn().mockResolvedValue(new Blob(['img'], { type: 'image/png' })),
      deleteProof: vi.fn().mockResolvedValue(undefined),
    };

    TestBed.configureTestingModule({
      providers: [
        ContributionsFacade,
        { provide: CONTRIBUTION_REPOSITORY, useValue: repositoryMock },
        {
          provide: NotificationService,
          useValue: { showSuccess: vi.fn(), showError: vi.fn() },
        },
      ],
    });

    facade = TestBed.inject(ContributionsFacade);
    facade.setContext(1, 'ORGANIZER');
  });

  it('computes progress signals and updates them when confirming', async () => {
    await facade.loadRoundContributions(10);

    expect(facade.totalCount()).toBe(2);
    expect(facade.paidCount()).toBe(1);
    expect(facade.progressPercentage()).toBe(50);
    expect(facade.collectedAmountFormatted()).toBe('500.00 MAD');
    expect(facade.allConfirmed()).toBe(false);
    expect(facade.canCloseCurrentRound()).toBe(false);

    await facade.confirm(2);

    expect(facade.paidCount()).toBe(2);
    expect(facade.progressPercentage()).toBe(100);
    expect(facade.collectedAmountFormatted()).toBe('1000.00 MAD');
    expect(facade.allConfirmed()).toBe(true);
    expect(facade.canCloseCurrentRound()).toBe(true);
  });

  it('uploads proof and updates contribution row, and maps validation errors', async () => {
    await facade.loadRoundContributions(10);

    const validFile = new File(['abc'], 'receipt.png', { type: 'image/png' });
    const uploaded = await facade.uploadProof(2, validFile);

    expect(uploaded?.filename).toBe('receipt.png');
    expect(facade.uploadProgress()).toBeNull();
    expect(facade.contributionRows()[1]?.proof?.filename).toBe('receipt.png');

    const badFile = new File(['abc'], 'bad.txt', { type: 'text/plain' });
    const rejected = await facade.uploadProof(2, badFile);
    expect(rejected).toBeNull();
    expect(facade.proofError()).toContain('Format non supporté');
  });
});
