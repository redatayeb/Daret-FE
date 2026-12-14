export interface AuthUser {
  readonly id: number;
  readonly email: string;
  readonly fullName: string;
}

export interface AuthSession {
  readonly accessToken: string;
  readonly tokenType: string;
  readonly expiresInMs: number;
  readonly user: AuthUser;
}

export interface LoginCredentials {
  readonly email: string;
  readonly password: string;
}

export interface RegisterPayload {
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly phone?: string;
}
