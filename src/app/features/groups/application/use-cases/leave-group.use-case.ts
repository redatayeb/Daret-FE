import { Injectable, inject } from '@angular/core';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class LeaveGroupUseCase {
  private readonly membershipRepository = inject(MEMBERSHIP_REPOSITORY);

  async execute(groupId: number): Promise<void> {
    await this.membershipRepository.leave(groupId);
  }
}
