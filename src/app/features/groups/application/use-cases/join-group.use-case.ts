import { Injectable, inject } from '@angular/core';
import { InviteCode } from '../../domain/value-objects/invite-code.vo';
import { toGroupViewModel } from '../mappers/group.mapper';
import { GroupViewModel } from '../models/group-view.model';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class JoinGroupUseCase {
  private readonly membershipRepository = inject(MEMBERSHIP_REPOSITORY);

  async execute(rawInviteCode: string): Promise<GroupViewModel> {
    const inviteCode = InviteCode.of(rawInviteCode);
    const joined = await this.membershipRepository.join(inviteCode);
    return toGroupViewModel(joined);
  }
}
