import { InjectionToken } from '@angular/core';
import { RoundRepository } from '../../domain/ports/round.repository';

export const ROUND_REPOSITORY = new InjectionToken<RoundRepository>('ROUND_REPOSITORY');
