import { CreateGroupInput, DaretGroup, PagedResult } from '../models/daret-group.model';

export interface GroupRepository {
  list(page?: number, size?: number): Promise<PagedResult<DaretGroup>>;
  create(input: CreateGroupInput): Promise<DaretGroup>;
  delete(groupId: number): Promise<void>;
}
