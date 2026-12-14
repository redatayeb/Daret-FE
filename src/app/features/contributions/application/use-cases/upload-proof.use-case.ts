import { Injectable, inject } from '@angular/core';
import { validateProofFile } from '../../domain/rules/contribution-transitions';
import { PaymentProof } from '../../domain/value-objects/payment-proof.vo';
import { CONTRIBUTION_REPOSITORY } from '../tokens/contributions.tokens';

@Injectable({ providedIn: 'root' })
export class UploadProofUseCase {
  private readonly repository = inject(CONTRIBUTION_REPOSITORY);

  async execute(
    contributionId: number,
    file: File,
    onProgress?: (percent: number) => void,
  ): Promise<PaymentProof> {
    const validationError = validateProofFile({ type: file.type, size: file.size });
    if (validationError) {
      throw new Error(validationError.message);
    }
    return this.repository.uploadProof(contributionId, file, onProgress);
  }
}
