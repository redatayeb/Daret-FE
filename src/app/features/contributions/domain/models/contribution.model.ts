import { Money } from '../value-objects/money.vo';
import { PaymentProof } from '../value-objects/payment-proof.vo';

export type ContributionStatus = 'PENDING' | 'DECLARED' | 'CONFIRMED';
export type ActorRole = 'ORGANIZER' | 'MEMBER';

export interface ContributionMember {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: ActorRole;
  readonly payoutOrder: number;
}

export interface Contribution {
  readonly id: number;
  readonly roundId: number;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly member: ContributionMember;
  readonly amount: Money;
  readonly status: ContributionStatus;
  readonly late: boolean;
  readonly note: string | null;
  readonly paymentDate: string | null;
  readonly confirmedAt: string | null;
  readonly proof?: PaymentProof | null;
}

export interface DeclareContributionInput {
  readonly note?: string;
  readonly paymentDate?: string;
}
