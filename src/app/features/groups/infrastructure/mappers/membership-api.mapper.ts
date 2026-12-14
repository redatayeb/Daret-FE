import { DaretGroup } from '../../domain/models/daret-group.model';
import { Member, MyDaretGroup } from '../../domain/models/member.model';
import { InviteCode } from '../../domain/value-objects/invite-code.vo';
import { Money } from '../../domain/value-objects/money.vo';
import { GroupApiResponse } from '../dto/group-api.dto';
import { MemberApiResponse, MyGroupApiResponse } from '../dto/membership-api.dto';

export function mapGroupApiToDomain(dto: GroupApiResponse): DaretGroup {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    monthlyAmount: Money.of(dto.monthlyAmount, 'MAD'),
    maxMembers: dto.maxMembers,
    status: dto.status,
    startDate: dto.startDate,
    ownerId: dto.ownerId,
    ownerFullName: dto.ownerFullName,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  };
}

export function mapMemberApiToDomain(dto: MemberApiResponse): Member {
  return {
    id: dto.id,
    userId: dto.userId,
    fullName: dto.fullName,
    email: dto.email,
    role: dto.role,
    payoutOrder: dto.payoutOrder,
    joinedAt: dto.joinedAt,
  };
}

export function mapMyGroupApiToDomain(dto: MyGroupApiResponse): MyDaretGroup {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    monthlyAmount: Money.of(dto.monthlyAmount, 'MAD'),
    maxMembers: dto.maxMembers,
    status: dto.status,
    startDate: dto.startDate,
    inviteCode: InviteCode.of(dto.inviteCode),
    myRole: dto.myRole,
    ownerId: dto.ownerId,
    ownerFullName: dto.ownerFullName,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  };
}
