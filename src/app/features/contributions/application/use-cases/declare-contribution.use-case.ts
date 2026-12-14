import { Injectable, inject } from '@angular/core';
import {
  Contribution,
  DeclareContributionInput,
} from '../../domain/models/contribution.model';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class DeclareContributionUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(contributionId: number, input: DeclareContributionInput): Promise<Contribution> {
    return this.repository.declare(contributionId, input);
  }
}
