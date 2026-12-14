import { Money } from '../value-objects/money.vo';

export type PayoutOrder = 'RANDOM' | 'MANUAL';
export type RoundStatus = 'UPCOMING' | 'CURRENT' | 'CLOSED';

export interface RoundRecipient {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: 'ORGANIZER' | 'MEMBER';
}

export interface Round {
  readonly id: number;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly recipient: RoundRecipient;
  readonly status: RoundStatus;
  readonly expectedAmount: Money;
  readonly paidOutAt: string | null;
}

export interface StartGroupInput {
  readonly payoutOrder: PayoutOrder;
  readonly memberIds?: readonly number[];
}
