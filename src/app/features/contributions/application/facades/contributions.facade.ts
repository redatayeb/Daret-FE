import { Injectable, computed, inject, signal } from '@angular/core';
import { NotificationService } from '@core/services/notification.service';
import {
  ActorRole,
  Contribution,
  DeclareContributionInput,
} from '../../domain/models/contribution.model';
import { canCloseRound } from '../../domain/rules/contribution-transitions';
import { Money } from '../../domain/value-objects/money.vo';
import { PaymentProof } from '../../domain/value-objects/payment-proof.vo';
import { toContributionViewModel } from '../mappers/contribution.mapper';
import { CloseRoundUseCase } from '../use-cases/close-round.use-case';
import { ConfirmContributionUseCase } from '../use-cases/confirm-contribution.use-case';
import { DeclareContributionUseCase } from '../use-cases/declare-contribution.use-case';
import { DeleteProofUseCase } from '../use-cases/delete-proof.use-case';
import { LoadMyContributionsUseCase } from '../use-cases/load-my-contributions.use-case';
import { LoadRoundContributionsUseCase } from '../use-cases/load-round-contributions.use-case';
import { RejectContributionUseCase } from '../use-cases/reject-contribution.use-case';
import { UploadProofUseCase } from '../use-cases/upload-proof.use-case';
import { ViewProofUseCase } from '../use-cases/view-proof.use-case';

@Injectable({ providedIn: 'root' })
export class ContributionsFacade {
  private readonly loadRoundUseCase = inject(LoadRoundContributionsUseCase);
  private readonly loadMyUseCase = inject(LoadMyContributionsUseCase);
  private readonly declareUseCase = inject(DeclareContributionUseCase);
  private readonly confirmUseCase = inject(ConfirmContributionUseCase);
  private readonly rejectUseCase = inject(RejectContributionUseCase);
  private readonly closeRoundUseCase = inject(CloseRoundUseCase);
  private readonly uploadProofUseCase = inject(UploadProofUseCase);
  private readonly deleteProofUseCase = inject(DeleteProofUseCase);
  private readonly viewProofUseCase = inject(ViewProofUseCase);
  private readonly notification = inject(NotificationService);

  private readonly _contributions = signal<readonly Contribution[]>([]);
  private readonly _myContributions = signal<readonly Contribution[]>([]);
  private readonly _actorRole = signal<ActorRole>('MEMBER');
  private readonly _currentUserId = signal<number>(0);
  private readonly _loading = signal(false);
  private readonly _submitting = signal(false);
  private readonly _error = signal<string | null>(null);
  private readonly _uploadProgress = signal<number | null>(null);
  private readonly _proofError = signal<string | null>(null);
  private readonly _proofLoading = signal(false);

  readonly loading = this._loading.asReadonly();
  readonly submitting = this._submitting.asReadonly();
  readonly error = this._error.asReadonly();
  readonly uploadProgress = this._uploadProgress.asReadonly();
  readonly proofError = this._proofError.asReadonly();
  readonly proofLoading = this._proofLoading.asReadonly();

  readonly paidCount = computed(
    () => this._contributions().filter((c) => c.status === 'CONFIRMED').length,
  );
  readonly totalCount = computed(() => this._contributions().length);
  readonly progressPercentage = computed(() => {
    const total = this.totalCount();
    return total === 0 ? 0 : Math.round((this.paidCount() / total) * 100);
  });
  readonly collectedAmount = computed(() =>
    this._contributions()
      .filter((c) => c.status === 'CONFIRMED')
      .reduce((acc, c) => acc.add(c.amount), Money.zero('MAD')),
  );
  readonly collectedAmountFormatted = computed(() => this.collectedAmount().format());
  readonly allConfirmed = computed(
    () => this.totalCount() > 0 && this.paidCount() === this.totalCount(),
  );
  readonly canCloseCurrentRound = computed(() =>
    canCloseRound(this._contributions(), this._actorRole()),
  );

  readonly contributionRows = computed(() =>
    this._contributions().map((c) =>
      toContributionViewModel(c, this._currentUserId(), this._actorRole()),
    ),
  );

  readonly myContributionRows = computed(() =>
    this._myContributions().map((c) =>
      toContributionViewModel(c, this._currentUserId(), this._actorRole()),
    ),
  );

  setContext(currentUserId: number, actorRole: ActorRole): void {
    this._currentUserId.set(currentUserId);
    this._actorRole.set(actorRole);
  }

  async loadRoundContributions(roundId: number): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const items = await this.loadRoundUseCase.execute(roundId);
      this._contributions.set(items);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load contributions');
    } finally {
      this._loading.set(false);
    }
  }

  async loadMyContributions(groupId: number): Promise<void> {
    try {
      const items = await this.loadMyUseCase.execute(groupId);
      this._myContributions.set(items);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load your contributions');
    }
  }

  async declare(contributionId: number, input: DeclareContributionInput): Promise<boolean> {
    return this.runMutation(async () => {
      const updated = await this.declareUseCase.execute(contributionId, input);
      this.replaceContribution(updated);
      this.notification.showSuccess('Payment declared');
    });
  }

  async confirm(contributionId: number): Promise<boolean> {
    return this.runMutation(async () => {
      const updated = await this.confirmUseCase.execute(contributionId);
      this.replaceContribution(updated);
      this.notification.showSuccess('Contribution confirmed');
    });
  }

  async reject(contributionId: number, reason: string): Promise<boolean> {
    return this.runMutation(async () => {
      const updated = await this.rejectUseCase.execute(contributionId, reason);
      this.replaceContribution(updated);
      this.notification.showSuccess('Contribution rejected');
    });
  }

  async closeRound(roundId: number): Promise<boolean> {
    return this.runMutation(async () => {
      await this.closeRoundUseCase.execute(roundId);
      this.notification.showSuccess('Round closed and pot finalized');
    });
  }

  async uploadProof(contributionId: number, file: File): Promise<PaymentProof | null> {
    this._proofError.set(null);
    this._uploadProgress.set(0);
    try {
      const proof = await this.uploadProofUseCase.execute(contributionId, file, (pct) => {
        this._uploadProgress.set(pct);
      });
      this.updateContributionProof(contributionId, proof);
      this.notification.showSuccess('Preuve de paiement enregistrée');
      return proof;
    } catch (err) {
      this._proofError.set(
        err instanceof Error ? err.message : 'Échec du téléversement de la preuve',
      );
      return null;
    } finally {
      this._uploadProgress.set(null);
    }
  }

  async deleteProof(contributionId: number): Promise<boolean> {
    this._proofError.set(null);
    this._submitting.set(true);
    try {
      await this.deleteProofUseCase.execute(contributionId);
      this.updateContributionProof(contributionId, null);
      this.notification.showSuccess('Preuve supprimée');
      return true;
    } catch (err) {
      this._proofError.set(
        err instanceof Error ? err.message : 'Échec de la suppression de la preuve',
      );
      return false;
    } finally {
      this._submitting.set(false);
    }
  }

  async viewProof(contributionId: number): Promise<Blob | null> {
    this._proofError.set(null);
    this._proofLoading.set(true);
    try {
      return await this.viewProofUseCase.execute(contributionId);
    } catch (err) {
      this._proofError.set(
        err instanceof Error ? err.message : 'Impossible de charger la preuve',
      );
      return null;
    } finally {
      this._proofLoading.set(false);
    }
  }

  clearProofError(): void {
    this._proofError.set(null);
  }

  private async runMutation(action: () => Promise<void>): Promise<boolean> {
    this._submitting.set(true);
    this._error.set(null);
    try {
      await action();
      return true;
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Operation failed');
      return false;
    } finally {
      this._submitting.set(false);
    }
  }

  private replaceContribution(updated: Contribution): void {
    this._contributions.update((items) =>
      items.map((item) => (item.id === updated.id ? updated : item)),
    );
    this._myContributions.update((items) =>
      items.map((item) => (item.id === updated.id ? updated : item)),
    );
  }

  private updateContributionProof(contributionId: number, proof: PaymentProof | null): void {
    this._contributions.update((items) =>
      items.map((item) => (item.id === contributionId ? { ...item, proof } : item)),
    );
    this._myContributions.update((items) =>
      items.map((item) => (item.id === contributionId ? { ...item, proof } : item)),
    );
  }
}
