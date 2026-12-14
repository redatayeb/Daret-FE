import { ActorRole, ContributionStatus } from '../../domain/models/contribution.model';

export interface ContributionMemberApiResponse {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: ActorRole;
  readonly payoutOrder: number;
}

export interface ProofMetadataApiDto {
  readonly filename: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly uploadedAt: string;
}

export interface ContributionApiResponse {
  readonly id: number;
  readonly roundId: number;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly member: ContributionMemberApiResponse;
  readonly amount: number;
  readonly status: ContributionStatus;
  readonly late: boolean;
  readonly note: string | null;
  readonly paymentDate: string | null;
  readonly confirmedAt: string | null;
  readonly proof?: ProofMetadataApiDto | null;
}

export interface DeclareContributionApiRequest {
  readonly note?: string;
  readonly paymentDate?: string;
}

export interface RejectContributionApiRequest {
  readonly reason: string;
}
