import { Injectable, inject } from '@angular/core';
import { toMyGroupViewModel } from '../mappers/membership.mapper';
import { MyGroupViewModel } from '../models/membership-view.model';
import { MEMBERSHIP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class LoadMyGroupsUseCase {
  private readonly membershipRepository = inject(MEMBERSHIP_REPOSITORY);

  async execute(): Promise<readonly MyGroupViewModel[]> {
    const groups = await this.membershipRepository.listMyGroups();
    return groups.map(toMyGroupViewModel);
  }
}
