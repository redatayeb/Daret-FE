import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Round } from '../../domain/models/round.model';
import { RoundRepository } from '../../domain/ports/round.repository';
import { Money } from '../../domain/value-objects/money.vo';
import { ROUND_REPOSITORY } from '../tokens/rounds.tokens';
import { StartGroupUseCase } from './start-group.use-case';

describe('StartGroupUseCase', () => {
  let useCase: StartGroupUseCase;
  let repositoryMock: RoundRepository;

  beforeEach(() => {
    const generatedRounds: Round[] = [
      {
        id: 1,
        roundNumber: 1,
        dueDate: '2027-01-31',
        status: 'CURRENT',
        expectedAmount: Money.of(2000, 'MAD'),
        recipient: {
          id: 11,
          userId: 2,
          fullName: 'Karim Member',
          email: 'karim@example.com',
          role: 'MEMBER',
        },
        paidOutAt: null,
      },
    ];

    repositoryMock = {
      startGroup: vi.fn().mockResolvedValue(generatedRounds),
      listRounds: vi.fn(),
      getCurrentRound: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        StartGroupUseCase,
        { provide: ROUND_REPOSITORY, useValue: repositoryMock },
      ],
    });

    useCase = TestBed.inject(StartGroupUseCase);
  });

  it('starts group with MANUAL order when all member IDs are valid', async () => {
    const result = await useCase.execute({
      groupId: 5,
      payoutOrder: 'MANUAL',
      orderedMemberIds: [11, 10],
      groupMemberIds: [10, 11],
    });

    expect(repositoryMock.startGroup).toHaveBeenCalledWith(5, {
      payoutOrder: 'MANUAL',
      memberIds: [11, 10],
    });
    expect(result).toHaveLength(1);
    expect(result[0]?.expectedAmountFormatted).toBe('2000.00 MAD');
  });

  it('rejects invalid MANUAL order before calling repository', async () => {
    await expect(
      useCase.execute({
        groupId: 5,
        payoutOrder: 'MANUAL',
        orderedMemberIds: [10, 10],
        groupMemberIds: [10, 11],
      }),
    ).rejects.toThrow('Manual payout order cannot contain duplicate members');

    expect(repositoryMock.startGroup).not.toHaveBeenCalled();
  });
});
