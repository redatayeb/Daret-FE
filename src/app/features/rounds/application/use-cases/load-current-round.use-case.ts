import { Injectable, inject } from '@angular/core';
import { toRoundViewModel } from '../mappers/round.mapper';
import { RoundViewModel } from '../models/round-view.model';
import { ROUND_REPOSITORY } from '../tokens/rounds.tokens';

@Injectable({ providedIn: 'root' })
export class LoadCurrentRoundUseCase {
  private readonly roundRepository = inject(ROUND_REPOSITORY);

  async execute(groupId: number): Promise<RoundViewModel> {
    const round = await this.roundRepository.getCurrentRound(groupId);
    return toRoundViewModel(round);
  }
}
