import {
  AuthSession,
  LoginCredentials,
  RegisterPayload,
} from '../models/auth-user.model';

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<AuthSession>;
  register(payload: RegisterPayload): Promise<AuthSession>;
}
