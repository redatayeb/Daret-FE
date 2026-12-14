import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DaretGroup } from '../../domain/models/daret-group.model';
import { MembershipRepository } from '../../domain/ports/membership.repository';
import { InviteCode } from '../../domain/value-objects/invite-code.vo';
import { Money } from '../../domain/value-objects/money.vo';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';
import { JoinGroupUseCase } from './join-group.use-case';

describe('JoinGroupUseCase', () => {
  let useCase: JoinGroupUseCase;
  let repositoryMock: MembershipRepository;

  beforeEach(() => {
    const joinedGroup: DaretGroup = {
      id: 7,
      name: 'Rabat Circle',
      description: 'Monthly pot',
      monthlyAmount: Money.of(500, 'MAD'),
      maxMembers: 4,
      status: 'DRAFT',
      startDate: null,
      ownerId: 1,
      ownerFullName: 'Amina Organizer',
      createdAt: '2026-11-30T12:00:00Z',
      updatedAt: '2026-11-30T12:00:00Z',
    };

    repositoryMock = {
      join: vi.fn().mockResolvedValue(joinedGroup),
      leave: vi.fn(),
      removeMember: vi.fn(),
      listMembers: vi.fn(),
      regenerateInviteCode: vi.fn(),
      listMyGroups: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        JoinGroupUseCase,
        { provide: MEMBERSHIP_REPOSITORY, useValue: repositoryMock },
      ],
    });

    useCase = TestBed.inject(JoinGroupUseCase);
  });

  it('validates the invite code, joins via repository, and maps to GroupViewModel', async () => {
    const result = await useCase.execute('AbC123xy');

    expect(repositoryMock.join).toHaveBeenCalledWith(InviteCode.of('AbC123xy'));
    expect(result.id).toBe(7);
    expect(result.totalPotFormatted).toBe('2000.00 MAD');
  });

  it('throws before calling the repository when the invite code is invalid', async () => {
    await expect(useCase.execute('bad')).rejects.toThrow(
      'Invite code must be 8 URL-safe characters',
    );
    expect(repositoryMock.join).not.toHaveBeenCalled();
  });
});
