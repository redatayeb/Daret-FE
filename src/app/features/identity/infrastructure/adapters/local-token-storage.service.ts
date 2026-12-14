import { Injectable } from '@angular/core';
import { AuthUser } from '../../domain/models/auth-user.model';
import { TokenStorage } from '../../domain/ports/token-storage.port';

const TOKEN_KEY = 'daret_access_token';
const USER_KEY = 'daret_auth_user';

@Injectable()
export class LocalTokenStorageService implements TokenStorage {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      localStorage.removeItem(USER_KEY);
      return null;
    }
  }

  setUser(user: AuthUser): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  clear(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}
