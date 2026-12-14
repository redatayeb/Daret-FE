import { Injectable, inject } from '@angular/core';
import { toMemberViewModel } from '../mappers/membership.mapper';
import { MemberViewModel } from '../models/membership-view.model';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class LoadMembersUseCase {
  private readonly membershipRepository = inject(MEMBERSHIP_REPOSITORY);

  async execute(groupId: number): Promise<readonly MemberViewModel[]> {
    const members = await this.membershipRepository.listMembers(groupId);
    return members.map(toMemberViewModel);
  }
}
