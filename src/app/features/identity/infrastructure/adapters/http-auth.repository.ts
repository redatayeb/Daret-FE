import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';
import {
  AuthSession,
  LoginCredentials,
  RegisterPayload,
} from '../../domain/models/auth-user.model';
import { AuthRepository } from '../../domain/ports/auth.repository';
import { AuthApiResponse, LoginApiRequest, RegisterApiRequest } from '../dto/auth-api.dto';

@Injectable()
export class HttpAuthRepository implements AuthRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async login(credentials: LoginCredentials): Promise<AuthSession> {
    const body: LoginApiRequest = {
      email: credentials.email,
      password: credentials.password,
    };
    const response = await firstValueFrom(
      this.http.post<AuthApiResponse>(`${this.apiBaseUrl}/auth/login`, body),
    );
    return this.toSession(response);
  }

  async register(payload: RegisterPayload): Promise<AuthSession> {
    const body: RegisterApiRequest = {
      fullName: payload.fullName,
      email: payload.email,
      password: payload.password,
      phone: payload.phone,
    };
    const response = await firstValueFrom(
      this.http.post<AuthApiResponse>(`${this.apiBaseUrl}/auth/register`, body),
    );
    return this.toSession(response);
  }

  private toSession(dto: AuthApiResponse): AuthSession {
    return {
      accessToken: dto.accessToken,
      tokenType: dto.tokenType,
      expiresInMs: dto.expiresInMs,
      user: {
        id: dto.userId,
        email: dto.email,
        fullName: dto.fullName,
      },
    };
  }
}
