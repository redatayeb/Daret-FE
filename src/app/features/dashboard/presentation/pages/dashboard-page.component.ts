import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { DashboardFacade } from '@features/dashboard/application/facades/dashboard.facade';
import { MembershipFacade } from '@features/groups/application/facades/membership.facade';
import { FrenchDatePipe } from '@shared/pipes/french-date.pipe';
import { MadCurrencyPipe } from '@shared/pipes/mad-currency.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { AvatarGeneratedComponent } from '@shared/ui/avatar-generated/avatar-generated.component';
import { CardHeaderComponent } from '@shared/ui/card/card-header.component';
import { CardComponent } from '@shared/ui/card/card.component';
import { DonutProgressComponent } from '@shared/ui/donut-progress/donut-progress.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { ProgressBarComponent } from '@shared/ui/progress-bar/progress-bar.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { StatCardComponent } from '@shared/ui/stat-card/stat-card.component';
import { StatusChipComponent } from '@shared/ui/status-chip/status-chip.component';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    TranslatePipe,
    MadCurrencyPipe,
    FrenchDatePipe,
    CardComponent,
    CardHeaderComponent,
    StatCardComponent,
    ProgressBarComponent,
    DonutProgressComponent,
    StatusChipComponent,
    AvatarGeneratedComponent,
    EmptyStateComponent,
    SkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
})
export class DashboardPageComponent implements OnInit {
  private readonly membershipFacade = inject(MembershipFacade);
  protected readonly facade = inject(DashboardFacade);

  ngOnInit(): void {
    void this.facade.load();
  }

  protected async onLeaveGroup(groupId: number): Promise<void> {
    await this.membershipFacade.leaveGroup(groupId);
    await this.facade.load();
  }
}
