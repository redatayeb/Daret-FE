import { Money } from '../value-objects/money.vo';

export type GroupStatus = 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export interface DaretGroup {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly monthlyAmount: Money;
  readonly maxMembers: number;
  readonly status: GroupStatus;
  readonly startDate: string | null;
  readonly ownerId: number;
  readonly ownerFullName: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CreateGroupInput {
  readonly name: string;
  readonly description?: string;
  readonly monthlyAmount: Money;
  readonly maxMembers: number;
  readonly startDate?: string;
}

export interface PagedResult<T> {
  readonly items: readonly T[];
  readonly totalElements: number;
  readonly page: number;
  readonly size: number;
}
