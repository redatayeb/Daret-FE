import { Injectable, inject } from '@angular/core';
import { Money } from '../../domain/value-objects/money.vo';
import { toGroupViewModel } from '../mappers/group.mapper';
import { CreateGroupCommand, GroupViewModel } from '../models/group-view.model';
import { GROUP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class CreateGroupUseCase {
  private readonly groupRepository = inject(GROUP_REPOSITORY);

  async execute(command: CreateGroupCommand): Promise<GroupViewModel> {
    const monthlyAmount = Money.of(command.monthlyAmount, 'MAD');
    if (monthlyAmount.amount <= 0) {
      throw new Error('Monthly contribution must be greater than zero');
    }

    const created = await this.groupRepository.create({
      name: command.name.trim(),
      description: command.description?.trim() || undefined,
      monthlyAmount,
      maxMembers: command.maxMembers,
      startDate: command.startDate || undefined,
    });

    return toGroupViewModel(created);
  }
}
