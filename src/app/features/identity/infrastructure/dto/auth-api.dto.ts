export interface AuthApiResponse {
  readonly accessToken: string;
  readonly tokenType: string;
  readonly expiresInMs: number;
  readonly userId: number;
  readonly email: string;
  readonly fullName: string;
}

export interface LoginApiRequest {
  readonly email: string;
  readonly password: string;
}

export interface RegisterApiRequest {
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly phone?: string;
}
