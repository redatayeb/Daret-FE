import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router, RouterLink } from '@angular/router';
import { SearchQueryService } from '@core/services/search-query.service';
import { NotificationsFacade } from '@features/notifications/application/facades/notifications.facade';
import { Notification } from '@features/notifications/domain/models/notification.model';
import { RelativeTimePipe } from '@shared/pipes/relative-time.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { AvatarGeneratedComponent } from '@shared/ui/avatar-generated/avatar-generated.component';

@Component({
  selector: 'app-topbar',
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    TranslatePipe,
    RelativeTimePipe,
    AvatarGeneratedComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  private readonly router = inject(Router);
  protected readonly searchQuery = inject(SearchQueryService);
  protected readonly notificationsFacade = inject(NotificationsFacade);

  readonly userName = input.required<string>();
  readonly showMenuButton = input<boolean>(false);

  readonly menuClick = output<void>();
  readonly logout = output<void>();

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery.setQuery(target.value);
  }

  protected async onSelectNotification(item: Notification): Promise<void> {
    if (!item.isRead) {
      await this.notificationsFacade.markRead(item.id);
    }
    if (item.groupId !== null) {
      await this.router.navigate(['/groups', item.groupId]);
    } else {
      await this.router.navigate(['/notifications']);
    }
  }
}
