import { DaretGroup } from '../models/daret-group.model';
import { Member, MyDaretGroup } from '../models/member.model';
import { InviteCode } from '../value-objects/invite-code.vo';

export interface MembershipRepository {
  join(inviteCode: InviteCode): Promise<DaretGroup>;
  leave(groupId: number): Promise<void>;
  removeMember(groupId: number, userId: number): Promise<void>;
  listMembers(groupId: number): Promise<readonly Member[]>;
  regenerateInviteCode(groupId: number): Promise<InviteCode>;
  listMyGroups(): Promise<readonly MyDaretGroup[]>;
}
