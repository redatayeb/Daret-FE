import { InjectionToken } from '@angular/core';
import { AuthRepository } from '../../domain/ports/auth.repository';
import { TokenStorage } from '../../domain/ports/token-storage.port';

export const AUTH_REPOSITORY = new InjectionToken<AuthRepository>('AUTH_REPOSITORY');
export const TOKEN_STORAGE = new InjectionToken<TokenStorage>('TOKEN_STORAGE');
