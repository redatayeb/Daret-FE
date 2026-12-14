import { Injectable, inject, signal } from '@angular/core';
import { NotificationService } from '@core/services/notification.service';
import { RoundViewModel, StartGroupCommand } from '../models/round-view.model';
import { LoadCurrentRoundUseCase } from '../use-cases/load-current-round.use-case';
import { LoadRoundsUseCase } from '../use-cases/load-rounds.use-case';
import { StartGroupUseCase } from '../use-cases/start-group.use-case';

@Injectable({ providedIn: 'root' })
export class RoundsFacade {
  private readonly startGroupUseCase = inject(StartGroupUseCase);
  private readonly loadRoundsUseCase = inject(LoadRoundsUseCase);
  private readonly loadCurrentRoundUseCase = inject(LoadCurrentRoundUseCase);
  private readonly notification = inject(NotificationService);

  private readonly _rounds = signal<readonly RoundViewModel[]>([]);
  private readonly _currentRound = signal<RoundViewModel | null>(null);
  private readonly _loading = signal(false);
  private readonly _starting = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly rounds = this._rounds.asReadonly();
  readonly currentRound = this._currentRound.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly starting = this._starting.asReadonly();
  readonly error = this._error.asReadonly();

  async loadRounds(groupId: number): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const rounds = await this.loadRoundsUseCase.execute(groupId);
      this._rounds.set(rounds);
      this._currentRound.set(rounds.find((r) => r.status === 'CURRENT') ?? null);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load rounds');
    } finally {
      this._loading.set(false);
    }
  }

  async loadCurrentRound(groupId: number): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const current = await this.loadCurrentRoundUseCase.execute(groupId);
      this._currentRound.set(current);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load current round');
    } finally {
      this._loading.set(false);
    }
  }

  async startGroup(command: StartGroupCommand): Promise<boolean> {
    this._starting.set(true);
    this._error.set(null);
    try {
      const rounds = await this.startGroupUseCase.execute(command);
      this._rounds.set(rounds);
      this._currentRound.set(rounds.find((r) => r.status === 'CURRENT') ?? null);
      this.notification.showSuccess('Group started and round schedule generated');
      return true;
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to start group');
      return false;
    } finally {
      this._starting.set(false);
    }
  }

  clear(): void {
    this._rounds.set([]);
    this._currentRound.set(null);
    this._error.set(null);
  }
}
