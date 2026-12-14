import { Injectable, inject } from '@angular/core';
import { Contribution } from '../../domain/models/contribution.model';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class RejectContributionUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(contributionId: number, reason: string): Promise<Contribution> {
    if (!reason.trim()) {
      throw new Error('Rejection reason is required');
    }
    return this.repository.reject(contributionId, reason.trim());
  }
}
