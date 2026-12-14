import { Injectable, inject } from '@angular/core';
import { Contribution } from '../../domain/models/contribution.model';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class LoadRoundContributionsUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(roundId: number): Promise<readonly Contribution[]> {
    return this.repository.listRoundContributions(roundId);
  }
}
