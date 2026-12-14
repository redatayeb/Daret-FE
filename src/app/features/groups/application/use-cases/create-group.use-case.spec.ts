import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DaretGroup } from '../../domain/models/daret-group.model';
import { GroupRepository } from '../../domain/ports/group.repository';
import { Money } from '../../domain/value-objects/money.vo';
import { GROUP_REPOSITORY } from '../tokens/groups.tokens';
import { CreateGroupUseCase } from './create-group.use-case';

describe('CreateGroupUseCase', () => {
  let useCase: CreateGroupUseCase;
  let repositoryMock: GroupRepository;

  beforeEach(() => {
    const createdGroup: DaretGroup = {
      id: 42,
      name: 'Family Daret',
      description: 'Monthly circle',
      monthlyAmount: Money.of(1000, 'MAD'),
      maxMembers: 6,
      status: 'DRAFT',
      startDate: '2027-01-01',
      ownerId: 1,
      ownerFullName: 'Amina El Amrani',
      createdAt: '2026-11-30T12:00:00Z',
      updatedAt: '2026-11-30T12:00:00Z',
    };

    repositoryMock = {
      list: vi.fn(),
      create: vi.fn().mockResolvedValue(createdGroup),
      delete: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        CreateGroupUseCase,
        { provide: GROUP_REPOSITORY, useValue: repositoryMock },
      ],
    });

    useCase = TestBed.inject(CreateGroupUseCase);
  });

  it('creates a group and maps it to a GroupViewModel with total pot', async () => {
    const result = await useCase.execute({
      name: '  Family Daret  ',
      description: '  Monthly circle  ',
      monthlyAmount: 1000,
      maxMembers: 6,
      startDate: '2027-01-01',
    });

    expect(repositoryMock.create).toHaveBeenCalledWith({
      name: 'Family Daret',
      description: 'Monthly circle',
      monthlyAmount: Money.of(1000, 'MAD'),
      maxMembers: 6,
      startDate: '2027-01-01',
    });
    expect(result.id).toBe(42);
    expect(result.monthlyAmountFormatted).toBe('1000.00 MAD');
    expect(result.totalPotFormatted).toBe('6000.00 MAD');
  });

  it('rejects non-positive monthly amounts before calling the repository', async () => {
    await expect(
      useCase.execute({
        name: 'Invalid Daret',
        monthlyAmount: 0,
        maxMembers: 4,
      }),
    ).rejects.toThrow('Monthly contribution must be greater than zero');

    expect(repositoryMock.create).not.toHaveBeenCalled();
  });
});
