export interface MemberViewModel {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: 'ORGANIZER' | 'MEMBER';
  readonly payoutOrder: number;
  readonly joinedAt: string;
}

export interface MyGroupViewModel {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly monthlyAmountFormatted: string;
  readonly totalPotFormatted: string;
  readonly maxMembers: number;
  readonly status: string;
  readonly startDate: string | null;
  readonly inviteCode: string;
  readonly myRole: 'ORGANIZER' | 'MEMBER';
  readonly ownerFullName: string;
}
