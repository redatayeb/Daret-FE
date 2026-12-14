import { BreakpointObserver } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthFacade } from '@features/identity/application/facades/auth.facade';
import { NotificationsFacade } from '@features/notifications/application/facades/notifications.facade';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { map } from 'rxjs';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatIconModule,
    SidebarComponent,
    TopbarComponent,
    TranslatePipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss',
})
export class AppShellComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);
  protected readonly authFacade = inject(AuthFacade);
  protected readonly notificationsFacade = inject(NotificationsFacade);

  protected readonly isMobile = toSignal(
    this.breakpointObserver
      .observe('(max-width: 959px)')
      .pipe(map((result) => result.matches)),
    { initialValue: false },
  );

  constructor() {
    effect(() => {
      if (this.authFacade.isAuthenticated()) {
        this.notificationsFacade.startPolling();
      } else {
        this.notificationsFacade.stopPolling();
      }
    });
  }
}
