import { GroupStatus } from '../../domain/models/daret-group.model';
import { MemberRole } from '../../domain/models/member.model';

export interface JoinGroupApiRequest {
  readonly inviteCode: string;
}

export interface MemberApiResponse {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: MemberRole;
  readonly payoutOrder: number;
  readonly joinedAt: string;
}

export interface InviteCodeApiResponse {
  readonly inviteCode: string;
}

export interface MyGroupApiResponse {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly monthlyAmount: number;
  readonly maxMembers: number;
  readonly status: GroupStatus;
  readonly startDate: string | null;
  readonly inviteCode: string;
  readonly myRole: MemberRole;
  readonly ownerId: number;
  readonly ownerFullName: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}
