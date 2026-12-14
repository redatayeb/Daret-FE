import { Injectable, inject } from '@angular/core';
import { GROUP_REPOSITORY } from '../tokens/groups.tokens';

@Injectable({ providedIn: 'root' })
export class DeleteGroupUseCase {
  private readonly groupRepository = inject(GROUP_REPOSITORY);

  async execute(groupId: number): Promise<void> {
    await this.groupRepository.delete(groupId);
  }
}
