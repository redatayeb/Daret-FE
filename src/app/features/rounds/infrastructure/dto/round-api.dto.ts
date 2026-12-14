import { PayoutOrder, RoundStatus } from '../../domain/models/round.model';

export interface StartGroupApiRequest {
  readonly payoutOrder: PayoutOrder;
  readonly memberIds?: readonly number[];
}

export interface RoundRecipientApiResponse {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: 'ORGANIZER' | 'MEMBER';
}

export interface RoundApiResponse {
  readonly id: number;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly status: RoundStatus;
  readonly expectedAmount: number;
  readonly recipient: RoundRecipientApiResponse;
  readonly paidOutAt: string | null;
}
