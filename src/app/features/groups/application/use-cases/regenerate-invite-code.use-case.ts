import { Injectable, inject } from '@angular/core';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class RegenerateInviteCodeUseCase {
  private readonly membershipRepository = inject(MEMBERSHIP_REPOSITORY);

  async execute(groupId: number): Promise<string> {
    const code = await this.membershipRepository.regenerateInviteCode(groupId);
    return code.value;
  }
}
