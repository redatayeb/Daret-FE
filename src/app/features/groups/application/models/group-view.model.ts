export interface GroupViewModel {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly monthlyAmountFormatted: string;
  readonly totalPotFormatted: string;
  readonly maxMembers: number;
  readonly status: string;
  readonly startDate: string | null;
  readonly ownerFullName: string;
}

export interface CreateGroupCommand {
  readonly name: string;
  readonly description?: string;
  readonly monthlyAmount: number;
  readonly maxMembers: number;
  readonly startDate?: string;
}
