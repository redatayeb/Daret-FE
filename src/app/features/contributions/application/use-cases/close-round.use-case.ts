import { Injectable, inject } from '@angular/core';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class CloseRoundUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(roundId: number): Promise<void> {
    await this.repository.closeRound(roundId);
  }
}
