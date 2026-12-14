import { ChangeDetectionStrategy, Component, OnInit, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ContributionsFacade } from '@features/contributions/application/facades/contributions.facade';
import { ContributionViewModel } from '@features/contributions/application/models/contribution-view.model';
import { FrenchDatePipe } from '@shared/pipes/french-date.pipe';
import { MadCurrencyPipe } from '@shared/pipes/mad-currency.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { AvatarGeneratedComponent } from '@shared/ui/avatar-generated/avatar-generated.component';
import { CardComponent } from '@shared/ui/card/card.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { ProgressBarComponent } from '@shared/ui/progress-bar/progress-bar.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { StatusChipComponent, StatusTone } from '@shared/ui/status-chip/status-chip.component';
import { DeclarePaymentDialogComponent } from '../declare-payment-dialog/declare-payment-dialog.component';
import { ProofViewerDialogComponent } from '../proof-viewer-dialog/proof-viewer-dialog.component';
import { RejectContributionDialogComponent } from '../reject-contribution-dialog/reject-contribution-dialog.component';
import { UploadProofDialogComponent } from '../upload-proof-dialog/upload-proof-dialog.component';

@Component({
  selector: 'app-current-round-panel',
  imports: [
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    TranslatePipe,
    MadCurrencyPipe,
    FrenchDatePipe,
    CardComponent,
    ProgressBarComponent,
    StatusChipComponent,
    AvatarGeneratedComponent,
    SkeletonComponent,
    EmptyStateComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './current-round-panel.component.html',
  styleUrl: './current-round-panel.component.scss',
})
export class CurrentRoundPanelComponent implements OnInit {
  private readonly dialog = inject(MatDialog);
  protected readonly facade = inject(ContributionsFacade);

  readonly roundId = input.required<number>();
  readonly roundNumber = input.required<number>();
  readonly dueDate = input.required<string>();
  readonly recipientName = input.required<string>();
  readonly expectedAmountFormatted = input.required<string>();
  readonly currentUserId = input.required<number>();
  readonly actorRole = input.required<'ORGANIZER' | 'MEMBER'>();

  readonly roundClosed = output<void>();

  ngOnInit(): void {
    this.facade.setContext(this.currentUserId(), this.actorRole());
    void this.facade.loadRoundContributions(this.roundId());
  }

  protected statusKey(status: ContributionViewModel['status']): string {
    switch (status) {
      case 'CONFIRMED':
        return 'status.confirmed';
      case 'DECLARED':
        return 'status.declared';
      default:
        return 'status.pending';
    }
  }

  protected statusTone(status: ContributionViewModel['status']): StatusTone {
    switch (status) {
      case 'CONFIRMED':
        return 'success';
      case 'DECLARED':
        return 'info';
      default:
        return 'warning';
    }
  }

  protected openDeclareDialog(row: ContributionViewModel): void {
    this.dialog.open(DeclarePaymentDialogComponent, {
      data: { contributionId: row.id, amountFormatted: row.amountFormatted },
      width: '420px',
    });
  }

  protected openRejectDialog(row: ContributionViewModel): void {
    this.dialog.open(RejectContributionDialogComponent, {
      data: { contributionId: row.id, memberName: row.memberName },
      width: '420px',
    });
  }

  protected openUploadProofDialog(row: ContributionViewModel): void {
    this.dialog.open(UploadProofDialogComponent, {
      data: { contributionId: row.id, existingProof: row.proof },
      width: '460px',
    });
  }

  protected openViewProofDialog(row: ContributionViewModel): void {
    if (!row.proof) {
      return;
    }
    this.dialog.open(ProofViewerDialogComponent, {
      data: {
        contributionId: row.id,
        filename: row.proof.filename,
        isPdf: row.proof.isPdf,
      },
      width: '680px',
    });
  }

  protected async onCloseRound(): Promise<void> {
    const closed = await this.facade.closeRound(this.roundId());
    if (closed) {
      this.roundClosed.emit();
    }
  }
}
