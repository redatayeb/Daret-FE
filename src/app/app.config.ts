import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';
import { authInterceptor } from '@core/interceptors/auth.interceptor';
import { errorInterceptor } from '@core/interceptors/error.interceptor';
import {
  GROUP_REPOSITORY,
  MEMBERSHIP_REPOSITORY,
} from '@features/groups/application/tokens/groups.tokens';
import { HttpGroupRepository } from '@features/groups/infrastructure/adapters/http-group.repository';
import { HttpMembershipRepository } from '@features/groups/infrastructure/adapters/http-membership.repository';
import { CONTRIBUTION_REPOSITORY } from '@features/contributions/application/tokens/contributions.tokens';
import { HttpContributionRepository } from '@features/contributions/infrastructure/adapters/http-contribution.repository';
import { DASHBOARD_REPOSITORY } from '@features/dashboard/application/tokens/dashboard.tokens';
import { HttpDashboardRepository } from '@features/dashboard/infrastructure/adapters/http-dashboard.repository';
import { NOTIFICATION_REPOSITORY } from '@features/notifications/application/tokens/notifications.tokens';
import { HttpNotificationRepository } from '@features/notifications/infrastructure/adapters/http-notification.repository';
import { ROUND_REPOSITORY } from '@features/rounds/application/tokens/rounds.tokens';
import { HttpRoundRepository } from '@features/rounds/infrastructure/adapters/http-round.repository';
import {
  AUTH_REPOSITORY,
  TOKEN_STORAGE,
} from '@features/identity/application/tokens/identity.tokens';
import { HttpAuthRepository } from '@features/identity/infrastructure/adapters/http-auth.repository';
import { LocalTokenStorageService } from '@features/identity/infrastructure/adapters/local-token-storage.service';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    { provide: AUTH_REPOSITORY, useClass: HttpAuthRepository },
    { provide: TOKEN_STORAGE, useClass: LocalTokenStorageService },
    { provide: GROUP_REPOSITORY, useClass: HttpGroupRepository },
    { provide: MEMBERSHIP_REPOSITORY, useClass: HttpMembershipRepository },
    { provide: ROUND_REPOSITORY, useClass: HttpRoundRepository },
    { provide: CONTRIBUTION_REPOSITORY, useClass: HttpContributionRepository },
    { provide: DASHBOARD_REPOSITORY, useClass: HttpDashboardRepository },
    { provide: NOTIFICATION_REPOSITORY, useClass: HttpNotificationRepository },
  ],
};
