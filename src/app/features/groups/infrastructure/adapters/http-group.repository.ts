import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';
import {
  CreateGroupInput,
  DaretGroup,
  PagedResult,
} from '../../domain/models/daret-group.model';
import { GroupRepository } from '../../domain/ports/group.repository';
import { Money } from '../../domain/value-objects/money.vo';
import {
  CreateGroupApiRequest,
  GroupApiResponse,
  SpringPageDto,
} from '../dto/group-api.dto';

@Injectable()
export class HttpGroupRepository implements GroupRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async list(page = 0, size = 20): Promise<PagedResult<DaretGroup>> {
    const params = new HttpParams().set('page', page).set('size', size);
    const dto = await firstValueFrom(
      this.http.get<SpringPageDto<GroupApiResponse>>(`${this.apiBaseUrl}/groups`, { params }),
    );
    return {
      items: dto.content.map((item) => this.toDomain(item)),
      totalElements: dto.totalElements,
      page: dto.number,
      size: dto.size,
    };
  }

  async create(input: CreateGroupInput): Promise<DaretGroup> {
    const body: CreateGroupApiRequest = {
      name: input.name,
      description: input.description,
      monthlyAmount: input.monthlyAmount.amount,
      maxMembers: input.maxMembers,
      startDate: input.startDate,
    };
    const dto = await firstValueFrom(
      this.http.post<GroupApiResponse>(`${this.apiBaseUrl}/groups`, body),
    );
    return this.toDomain(dto);
  }

  async delete(groupId: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.apiBaseUrl}/groups/${groupId}`));
  }

  private toDomain(dto: GroupApiResponse): DaretGroup {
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
}
