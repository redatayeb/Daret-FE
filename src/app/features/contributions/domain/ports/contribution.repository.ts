import { Contribution, DeclareContributionInput } from '../models/contribution.model';
import { PaymentProof } from '../value-objects/payment-proof.vo';

export interface ContributionRepository {
  listRoundContributions(roundId: number): Promise<readonly Contribution[]>;
  listMyContributions(groupId: number): Promise<readonly Contribution[]>;
  declare(contributionId: number, input: DeclareContributionInput): Promise<Contribution>;
  confirm(contributionId: number): Promise<Contribution>;
  reject(contributionId: number, reason: string): Promise<Contribution>;
  closeRound(roundId: number): Promise<void>;
  uploadProof(
    contributionId: number,
    file: File,
    onProgress?: (percent: number) => void,
  ): Promise<PaymentProof>;
  downloadProof(contributionId: number): Promise<Blob>;
  deleteProof(contributionId: number): Promise<void>;
}
