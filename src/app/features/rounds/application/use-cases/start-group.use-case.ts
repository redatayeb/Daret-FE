import { Injectable, inject } from '@angular/core';
import { validateManualPayoutOrder } from '../../domain/services/payout-order.validator';
import { toRoundViewModel } from '../mappers/round.mapper';
import { RoundViewModel, StartGroupCommand } from '../models/round-view.model';
import { ROUND_REPOSITORY } from '../tokens/rounds.tokens';

@Injectable({ providedIn: 'root' })
export class StartGroupUseCase {
  private readonly roundRepository = inject(ROUND_REPOSITORY);

  async execute(command: StartGroupCommand): Promise<readonly RoundViewModel[]> {
    if (command.payoutOrder === 'MANUAL') {
      const orderedIds = command.orderedMemberIds ?? [];
      const groupIds = command.groupMemberIds ?? [];
      validateManualPayoutOrder(orderedIds, groupIds);
    }

    const rounds = await this.roundRepository.startGroup(command.groupId, {
      payoutOrder: command.payoutOrder,
      memberIds: command.payoutOrder === 'MANUAL' ? command.orderedMemberIds : undefined,
    });

    return rounds.map(toRoundViewModel);
  }
}
