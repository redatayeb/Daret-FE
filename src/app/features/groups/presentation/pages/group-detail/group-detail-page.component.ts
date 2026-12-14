import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NotificationService } from '@core/services/notification.service';
import { CurrentRoundPanelComponent } from '@features/contributions/presentation/components/current-round-panel/current-round-panel.component';
import { MembershipFacade } from '@features/groups/application/facades/membership.facade';
import { MyGroupViewModel } from '@features/groups/application/models/membership-view.model';
import { AuthFacade } from '@features/identity/application/facades/auth.facade';
import { RoundsFacade } from '@features/rounds/application/facades/rounds.facade';
import { RoundsTimelineComponent } from '@features/rounds/presentation/components/rounds-timeline/rounds-timeline.component';
import {
  StartGroupDialogComponent,
  StartGroupDialogData,
} from '@features/rounds/presentation/components/start-group-dialog/start-group-dialog.component';
import { FrenchDatePipe } from '@shared/pipes/french-date.pipe';
import { MadCurrencyPipe } from '@shared/pipes/mad-currency.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { AvatarGeneratedComponent } from '@shared/ui/avatar-generated/avatar-generated.component';
import { CardComponent } from '@shared/ui/card/card.component';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '@shared/ui/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { StatusChipComponent, StatusTone } from '@shared/ui/status-chip/status-chip.component';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-group-detail-page',
  imports: [
    RouterLink,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatTabsModule,
    TranslatePipe,
    MadCurrencyPipe,
    FrenchDatePipe,
    CardComponent,
    AvatarGeneratedComponent,
    StatusChipComponent,
    EmptyStateComponent,
    SkeletonComponent,
    RoundsTimelineComponent,
    CurrentRoundPanelComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './group-detail-page.component.html',
  styleUrl: './group-detail-page.component.scss',
})
export class GroupDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly notification = inject(NotificationService);
  protected readonly authFacade = inject(AuthFacade);
  protected readonly membershipFacade = inject(MembershipFacade);
  protected readonly roundsFacade = inject(RoundsFacade);

  ngOnInit(): void {
    const idParam = Number(this.route.snapshot.paramMap.get('id'));
    if (Number.isFinite(idParam) && idParam > 0) {
      void this.membershipFacade.loadGroupDetail(idParam);
      void this.roundsFacade.loadRounds(idParam);
    }
  }

  protected statusKey(status: string): string {
    switch (status) {
      case 'ACTIVE':
        return 'status.active';
      case 'COMPLETED':
        return 'status.completed';
      case 'CANCELLED':
        return 'status.cancelled';
      default:
        return 'status.draft';
    }
  }

  protected statusTone(status: string): StatusTone {
    switch (status) {
      case 'ACTIVE':
        return 'success';
      case 'COMPLETED':
        return 'info';
      case 'CANCELLED':
        return 'danger';
      default:
        return 'warning';
    }
  }

  protected async copyInviteCode(code: string): Promise<void> {
    await navigator.clipboard.writeText(code);
    this.notification.showSuccess("Code d'invitation copié");
  }

  protected async confirmLeave(groupId: number): Promise<void> {
    const data: ConfirmDialogData = {
      title: 'Quitter le groupe',
      message: 'Êtes-vous sûr de vouloir quitter ce groupe Daret ?',
      confirmLabel: 'Quitter',
      danger: true,
    };
    const confirmed = await firstValueFrom(
      this.dialog.open(ConfirmDialogComponent, { data, width: '400px' }).afterClosed(),
    );
    if (confirmed) {
      await this.membershipFacade.leaveGroup(groupId);
    }
  }

  protected async confirmDelete(group: MyGroupViewModel): Promise<void> {
    const data: ConfirmDialogData = {
      title: 'Supprimer le groupe',
      message: `Êtes-vous sûr de vouloir supprimer définitivement "${group.name}" ? Cette action est irréversible.`,
      confirmLabel: 'Supprimer',
      danger: true,
    };
    const confirmed = await firstValueFrom(
      this.dialog.open(ConfirmDialogComponent, { data, width: '420px' }).afterClosed(),
    );
    if (confirmed) {
      await this.membershipFacade.deleteGroup(group.id);
    }
  }

  protected async openStartDialog(group: MyGroupViewModel): Promise<void> {
    const dialogData: StartGroupDialogData = {
      groupId: group.id,
      groupName: group.name,
      members: this.membershipFacade.members().map((m) => ({
        id: m.id,
        fullName: m.fullName,
        email: m.email,
      })),
    };

    const ref = this.dialog.open(StartGroupDialogComponent, {
      data: dialogData,
      width: '480px',
    });

    const started = await firstValueFrom(ref.afterClosed());
    if (started) {
      await Promise.all([
        this.membershipFacade.loadGroupDetail(group.id),
        this.roundsFacade.loadRounds(group.id),
      ]);
    }
  }

  protected async onRoundClosed(groupId: number): Promise<void> {
    await Promise.all([
      this.membershipFacade.loadGroupDetail(groupId),
      this.roundsFacade.loadRounds(groupId),
    ]);
  }
}
