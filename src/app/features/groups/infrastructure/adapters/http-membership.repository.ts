import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';
import { DaretGroup } from '../../domain/models/daret-group.model';
import { Member, MyDaretGroup } from '../../domain/models/member.model';
import { MembershipRepository } from '../../domain/ports/membership.repository';
import { InviteCode } from '../../domain/value-objects/invite-code.vo';
import { GroupApiResponse } from '../dto/group-api.dto';
import {
  InviteCodeApiResponse,
  JoinGroupApiRequest,
  MemberApiResponse,
  MyGroupApiResponse,
} from '../dto/membership-api.dto';
import {
  mapGroupApiToDomain,
  mapMemberApiToDomain,
  mapMyGroupApiToDomain,
} from '../mappers/membership-api.mapper';

@Injectable()
export class HttpMembershipRepository implements MembershipRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async join(inviteCode: InviteCode): Promise<DaretGroup> {
    const body: JoinGroupApiRequest = { inviteCode: inviteCode.value };
    const dto = await firstValueFrom(
      this.http.post<GroupApiResponse>(`${this.apiBaseUrl}/groups/join`, body),
    );
    return mapGroupApiToDomain(dto);
  }

  async leave(groupId: number): Promise<void> {
    await firstValueFrom(
      this.http.delete<void>(`${this.apiBaseUrl}/groups/${groupId}/members/me`),
    );
  }

  async removeMember(groupId: number, userId: number): Promise<void> {
    await firstValueFrom(
      this.http.delete<void>(`${this.apiBaseUrl}/groups/${groupId}/members/${userId}`),
    );
  }

  async listMembers(groupId: number): Promise<readonly Member[]> {
    const dtos = await firstValueFrom(
      this.http.get<readonly MemberApiResponse[]>(`${this.apiBaseUrl}/groups/${groupId}/members`),
    );
    return dtos.map(mapMemberApiToDomain);
  }

  async regenerateInviteCode(groupId: number): Promise<InviteCode> {
    const dto = await firstValueFrom(
      this.http.post<InviteCodeApiResponse>(
        `${this.apiBaseUrl}/groups/${groupId}/invite-code/regenerate`,
        {},
      ),
    );
    return InviteCode.of(dto.inviteCode);
  }

  async listMyGroups(): Promise<readonly MyDaretGroup[]> {
    const dtos = await firstValueFrom(
      this.http.get<readonly MyGroupApiResponse[]>(`${this.apiBaseUrl}/groups/mine`),
    );
    return dtos.map(mapMyGroupApiToDomain);
  }
}
