import { Injectable, inject } from '@angular/core';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class DeleteProofUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(contributionId: number): Promise<void> {
    await this.repository.deleteProof(contributionId);
  }
}
