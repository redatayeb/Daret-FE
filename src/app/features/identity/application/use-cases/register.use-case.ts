import { Injectable, inject } from '@angular/core';
import { AuthSession, RegisterPayload } from '../../domain/models/auth-user.model';
import { AUTH_REPOSITORY, TOKEN_STORAGE } from '../tokens/identity.tokens';

@Injectable({ providedIn: 'root' })
export class RegisterUseCase {
  private readonly authRepository = inject(AUTH_REPOSITORY);
  private readonly tokenStorage = inject(TOKEN_STORAGE);

  async execute(payload: RegisterPayload): Promise<AuthSession> {
    const session = await this.authRepository.register(payload);
    this.tokenStorage.setToken(session.accessToken);
    this.tokenStorage.setUser(session.user);
    return session;
  }
}
