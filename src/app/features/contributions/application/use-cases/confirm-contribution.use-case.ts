import { Injectable, inject } from '@angular/core';
import { Contribution } from '../../domain/models/contribution.model';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class ConfirmContributionUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(contributionId: number): Promise<Contribution> {
    return this.repository.confirm(contributionId);
  }
}
