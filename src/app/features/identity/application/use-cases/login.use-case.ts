import { Injectable, inject } from '@angular/core';
import { AuthSession, LoginCredentials } from '../../domain/models/auth-user.model';
import { AUTH_REPOSITORY, TOKEN_STORAGE } from '../tokens/identity.tokens';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  private readonly authRepository = inject(AUTH_REPOSITORY);
  private readonly tokenStorage = inject(TOKEN_STORAGE);

  async execute(credentials: LoginCredentials): Promise<AuthSession> {
    const session = await this.authRepository.login(credentials);
    this.tokenStorage.setToken(session.accessToken);
    this.tokenStorage.setUser(session.user);
    return session;
  }
}
