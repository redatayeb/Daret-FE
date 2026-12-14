import { InjectionToken } from '@angular/core';
import { ContributionRepository } from '../../domain/ports/contribution.repository';

export const CONTRIBUTION_REPOSITORY = new InjectionToken<ContributionRepository>(
  'CONTRIBUTION_REPOSITORY',
);
