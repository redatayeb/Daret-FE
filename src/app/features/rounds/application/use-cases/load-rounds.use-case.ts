import { Injectable, inject } from '@angular/core';
import { toRoundViewModel } from '../mappers/round.mapper';
import { RoundViewModel } from '../models/round-view.model';
import { ROUND_REPOSITORY } from '../tokens/rounds.tokens';

@Injectable({ providedIn: 'root' })
export class LoadRoundsUseCase {
  private readonly roundRepository = inject(ROUND_REPOSITORY);

  async execute(groupId: number): Promise<readonly RoundViewModel[]> {
    const rounds = await this.roundRepository.listRounds(groupId);
    return rounds.map(toRoundViewModel);
  }
}
