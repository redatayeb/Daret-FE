import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';
import { Round, StartGroupInput } from '../../domain/models/round.model';
import { RoundRepository } from '../../domain/ports/round.repository';
import { RoundApiResponse, StartGroupApiRequest } from '../dto/round-api.dto';
import { mapRoundApiToDomain } from '../mappers/round-api.mapper';

@Injectable()
export class HttpRoundRepository implements RoundRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async startGroup(groupId: number, input: StartGroupInput): Promise<readonly Round[]> {
    const body: StartGroupApiRequest = {
      payoutOrder: input.payoutOrder,
      memberIds: input.memberIds,
    };
    const dtos = await firstValueFrom(
      this.http.post<readonly RoundApiResponse[]>(`${this.apiBaseUrl}/groups/${groupId}/start`, body),
    );
    return dtos.map(mapRoundApiToDomain);
  }

  async listRounds(groupId: number): Promise<readonly Round[]> {
    const dtos = await firstValueFrom(
      this.http.get<readonly RoundApiResponse[]>(`${this.apiBaseUrl}/groups/${groupId}/rounds`),
    );
    return dtos.map(mapRoundApiToDomain);
  }

  async getCurrentRound(groupId: number): Promise<Round> {
    const dto = await firstValueFrom(
      this.http.get<RoundApiResponse>(`${this.apiBaseUrl}/groups/${groupId}/rounds/current`),
    );
    return mapRoundApiToDomain(dto);
  }
}
