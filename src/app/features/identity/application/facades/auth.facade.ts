import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  AuthUser,
  LoginCredentials,
  RegisterPayload,
} from '../../domain/models/auth-user.model';
import { TOKEN_STORAGE } from '../tokens/identity.tokens';
import { LoginUseCase } from '../use-cases/login.use-case';
import { LogoutUseCase } from '../use-cases/logout.use-case';
import { RegisterUseCase } from '../use-cases/register.use-case';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly loginUseCase = inject(LoginUseCase);
  private readonly registerUseCase = inject(RegisterUseCase);
  private readonly logoutUseCase = inject(LogoutUseCase);
  private readonly tokenStorage = inject(TOKEN_STORAGE);
  private readonly router = inject(Router);

  private readonly _user = signal<AuthUser | null>(this.tokenStorage.getUser());
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly user = this._user.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isAuthenticated = computed(
    () => this._user() !== null && this.tokenStorage.getToken() !== null,
  );

  async login(credentials: LoginCredentials): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const session = await this.loginUseCase.execute(credentials);
      this._user.set(session.user);
      await this.router.navigate(['/dashboard']);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Login failed');
    } finally {
      this._loading.set(false);
    }
  }

  async register(payload: RegisterPayload): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const session = await this.registerUseCase.execute(payload);
      this._user.set(session.user);
      await this.router.navigate(['/groups']);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      this._loading.set(false);
    }
  }

  async logout(): Promise<void> {
    this.logoutUseCase.execute();
    this._user.set(null);
    this._error.set(null);
    await this.router.navigate(['/auth/login']);
  }

  clearSession(): void {
    this.logoutUseCase.execute();
    this._user.set(null);
  }
}
