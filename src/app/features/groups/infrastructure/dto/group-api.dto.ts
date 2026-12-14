import { GroupStatus } from '../../domain/models/daret-group.model';

export interface GroupApiResponse {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly monthlyAmount: number;
  readonly maxMembers: number;
  readonly status: GroupStatus;
  readonly startDate: string | null;
  readonly ownerId: number;
  readonly ownerFullName: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CreateGroupApiRequest {
  readonly name: string;
  readonly description?: string;
  readonly monthlyAmount: number;
  readonly maxMembers: number;
  readonly startDate?: string;
}

export interface SpringPageDto<T> {
  readonly content: readonly T[];
  readonly totalElements: number;
  readonly number: number;
  readonly size: number;
}
