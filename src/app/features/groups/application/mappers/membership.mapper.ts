import { Member, MyDaretGroup } from '../../domain/models/member.model';
import { MemberViewModel, MyGroupViewModel } from '../models/membership-view.model';

export function toMemberViewModel(member: Member): MemberViewModel {
  return {
    id: member.id,
    userId: member.userId,
    fullName: member.fullName,
    email: member.email,
    role: member.role,
    payoutOrder: member.payoutOrder,
    joinedAt: member.joinedAt,
  };
}

export function toMyGroupViewModel(group: MyDaretGroup): MyGroupViewModel {
  const totalPot = group.monthlyAmount.multiply(group.maxMembers);
  return {
    id: group.id,
    name: group.name,
    description: group.description,
    monthlyAmountFormatted: group.monthlyAmount.format(),
    totalPotFormatted: totalPot.format(),
    maxMembers: group.maxMembers,
    status: group.status,
    startDate: group.startDate,
    inviteCode: group.inviteCode.value,
    myRole: group.myRole,
    ownerFullName: group.ownerFullName,
  };
}
