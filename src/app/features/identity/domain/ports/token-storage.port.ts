import { AuthUser } from '../models/auth-user.model';

export interface TokenStorage {
  getToken(): string | null;
  setToken(token: string): void;
  getUser(): AuthUser | null;
  setUser(user: AuthUser): void;
  clear(): void;
}
