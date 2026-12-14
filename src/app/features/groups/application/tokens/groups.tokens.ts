import { InjectionToken } from '@angular/core';
import { GroupRepository } from '../../domain/ports/group.repository';
import { MembershipRepository } from '../../domain/ports/membership.repository';

export const GROUP_REPOSITORY = new InjectionToken<GroupRepository>('GROUP_REPOSITORY');
export const MEMBERSHIP_REPOSITORY = new InjectionToken<MembershipRepository>(
  'MEMBERSHIP_REPOSITORY',
);
