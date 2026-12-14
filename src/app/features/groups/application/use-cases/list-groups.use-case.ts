import { Injectable, inject } from '@angular/core';
import { toGroupViewModel } from '../mappers/group.mapper';
import { GroupViewModel } from '../models/group-view.model';
import { GROUP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class ListGroupsUseCase {
  private readonly groupRepository = inject(GROUP_REPOSITORY);

  async execute(page = 0, size = 20): Promise<readonly GroupViewModel[]> {
    const result = await this.groupRepository.list(page, size);
    return result.items.map(toGroupViewModel);
  }
}
