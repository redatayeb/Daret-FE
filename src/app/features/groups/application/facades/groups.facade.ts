import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '@core/services/notification.service';
import { CreateGroupCommand, GroupViewModel } from '../models/group-view.model';
import { CreateGroupUseCase } from '../use-cases/create-group.use-case';
import { ListGroupsUseCase } from '../use-cases/list-groups.use-case';

@Injectable({ providedIn: 'root' })
export class GroupsFacade {
  private readonly listGroupsUseCase = inject(ListGroupsUseCase);
  private readonly createGroupUseCase = inject(CreateGroupUseCase);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);

  private readonly _groups = signal<readonly GroupViewModel[]>([]);
  private readonly _loading = signal(false);
  private readonly _creating = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly groups = this._groups.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly creating = this._creating.asReadonly();
  readonly error = this._error.asReadonly();

  async loadGroups(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const items = await this.listGroupsUseCase.execute();
      this._groups.set(items);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load groups');
    } finally {
      this._loading.set(false);
    }
  }

  async createGroup(command: CreateGroupCommand): Promise<void> {
    this._creating.set(true);
    this._error.set(null);
    try {
      const created = await this.createGroupUseCase.execute(command);
      this._groups.update((current) => [created, ...current]);
      this.notification.showSuccess(`Group "${created.name}" created`);
      await this.router.navigate(['/groups']);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to create group');
    } finally {
      this._creating.set(false);
    }
  }
}
