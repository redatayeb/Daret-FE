import { DaretGroup } from './daret-group.model';
import { InviteCode } from '../value-objects/invite-code.vo';

export type MemberRole = 'ORGANIZER' | 'MEMBER';

export interface Member {
  readonly id: number;
  readonly userId: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: MemberRole;
  readonly payoutOrder: number;
  readonly joinedAt: string;
}

export interface MyDaretGroup extends DaretGroup {
  readonly inviteCode: InviteCode;
  readonly myRole: MemberRole;
}
