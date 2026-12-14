import { Injectable, inject } from '@angular/core';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class RemoveMemberUseCase {
  private readonly membershipRepository = inject(MEMBERSHIP_REPOSITORY);

  async execute(groupId: number, userId: number): Promise<void> {
    await this.membershipRepository.removeMember(groupId, userId);
  }
}
