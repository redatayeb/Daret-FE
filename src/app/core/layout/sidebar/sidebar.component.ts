import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

interface NavItem {
  readonly labelKey: string;
  readonly icon: string;
  readonly route: string;
  readonly isNotifications?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, MatIconModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly badgeLabel = input<string>('');
  readonly navigate = output<void>();
  readonly logout = output<void>();

  protected readonly navItems: readonly NavItem[] = [
    { labelKey: 'nav.home', icon: 'home', route: '/dashboard' },
    { labelKey: 'nav.groups', icon: 'groups', route: '/groups/mine' },
    { labelKey: 'nav.transactions', icon: 'swap_horiz', route: '/transactions' },
    { labelKey: 'nav.notifications', icon: 'notifications', route: '/notifications', isNotifications: true },
    { labelKey: 'nav.profile', icon: 'person', route: '/profile' },
    { labelKey: 'nav.settings', icon: 'settings', route: '/settings' },
  ];
}
