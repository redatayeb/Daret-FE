import { Injectable, inject } from '@angular/core';
import { TOKEN_STORAGE } from '../tokens/identity.tokens';

@Injectable({ providedIn: 'root' })
export class LogoutUseCase {
  private readonly tokenStorage = inject(TOKEN_STORAGE);

  execute(): void {
    this.tokenStorage.clear();
  }
}
