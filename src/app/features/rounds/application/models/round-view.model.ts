export interface RoundViewModel {
  readonly id: number;
  readonly roundNumber: number;
  readonly dueDate: string;
  readonly status: 'UPCOMING' | 'CURRENT' | 'CLOSED';
  readonly expectedAmountFormatted: string;
  readonly recipientName: string;
  readonly recipientEmail: string;
  readonly paidOutAt: string | null;
}

export interface StartGroupCommand {
  readonly groupId: number;
  readonly payoutOrder: 'RANDOM' | 'MANUAL';
  readonly orderedMemberIds?: readonly number[];
  readonly groupMemberIds?: readonly number[];
}
