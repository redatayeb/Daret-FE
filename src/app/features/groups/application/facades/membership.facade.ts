import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '@core/services/notification.service';
import { MemberViewModel, MyGroupViewModel } from '../models/membership-view.model';
import { DeleteGroupUseCase } from '../use-cases/delete-group.use-case';
import { JoinGroupUseCase } from '../use-cases/join-group.use-case';
import { LeaveGroupUseCase } from '../use-cases/leave-group.use-case';
import { LoadMembersUseCase } from '../use-cases/load-members.use-case';
import { LoadMyGroupsUseCase } from '../use-cases/load-my-groups.use-case';
import { RegenerateInviteCodeUseCase } from '../use-cases/regenerate-invite-code.use-case';
import { RemoveMemberUseCase } from '../use-cases/remove-member.use-case';

@Injectable({ providedIn: 'root' })
export class MembershipFacade {
  private readonly loadMyGroupsUseCase = inject(LoadMyGroupsUseCase);
  private readonly loadMembersUseCase = inject(LoadMembersUseCase);
  private readonly joinGroupUseCase = inject(JoinGroupUseCase);
  private readonly leaveGroupUseCase = inject(LeaveGroupUseCase);
  private readonly deleteGroupUseCase = inject(DeleteGroupUseCase);
  private readonly removeMemberUseCase = inject(RemoveMemberUseCase);
  private readonly regenerateInviteCodeUseCase = inject(RegenerateInviteCodeUseCase);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);

  private readonly _myGroups = signal<readonly MyGroupViewModel[]>([]);
  private readonly _members = signal<readonly MemberViewModel[]>([]);
  private readonly _selectedGroupId = signal<number | null>(null);
  private readonly _loading = signal(false);
  private readonly _submitting = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly myGroups = this._myGroups.asReadonly();
  readonly members = this._members.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly submitting = this._submitting.asReadonly();
  readonly error = this._error.asReadonly();

  readonly selectedGroup = computed(() => {
    const id = this._selectedGroupId();
    if (id === null) {
      return null;
    }
    return this._myGroups().find((group) => group.id === id) ?? null;
  });

  async loadMyGroups(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const groups = await this.loadMyGroupsUseCase.execute();
      this._myGroups.set(groups);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load your groups');
    } finally {
      this._loading.set(false);
    }
  }

  async loadGroupDetail(groupId: number): Promise<void> {
    this._selectedGroupId.set(groupId);
    this._loading.set(true);
    this._error.set(null);
    try {
      const [groups, members] = await Promise.all([
        this.loadMyGroupsUseCase.execute(),
        this.loadMembersUseCase.execute(groupId),
      ]);
      this._myGroups.set(groups);
      this._members.set(members);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to load group details');
    } finally {
      this._loading.set(false);
    }
  }

  async joinGroup(inviteCode: string): Promise<void> {
    this._submitting.set(true);
    this._error.set(null);
    try {
      const joined = await this.joinGroupUseCase.execute(inviteCode);
      this.notification.showSuccess(`Joined "${joined.name}"`);
      await this.router.navigate(['/groups', joined.id]);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to join group');
    } finally {
      this._submitting.set(false);
    }
  }

  async leaveGroup(groupId: number): Promise<void> {
    this._submitting.set(true);
    this._error.set(null);
    try {
      await this.leaveGroupUseCase.execute(groupId);
      this._myGroups.update((groups) => groups.filter((g) => g.id !== groupId));
      this.notification.showSuccess('You left the group');
      await this.router.navigate(['/groups/mine']);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to leave group');
    } finally {
      this._submitting.set(false);
    }
  }

  async removeMember(groupId: number, userId: number): Promise<void> {
    this._submitting.set(true);
    this._error.set(null);
    try {
      await this.removeMemberUseCase.execute(groupId, userId);
      this._members.update((items) => items.filter((m) => m.userId !== userId));
      this.notification.showSuccess('Member removed');
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to remove member');
    } finally {
      this._submitting.set(false);
    }
  }

  async regenerateInviteCode(groupId: number): Promise<void> {
    this._submitting.set(true);
    this._error.set(null);
    try {
      const newCode = await this.regenerateInviteCodeUseCase.execute(groupId);
      this._myGroups.update((groups) =>
        groups.map((g) => (g.id === groupId ? { ...g, inviteCode: newCode } : g)),
      );
      this.notification.showSuccess('Invite code regenerated');
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Failed to regenerate invite code');
    } finally {
      this._submitting.set(false);
    }
  }

  async deleteGroup(groupId: number): Promise<void> {
    this._submitting.set(true);
    this._error.set(null);
    try {
      await this.deleteGroupUseCase.execute(groupId);
      this._myGroups.update((groups) => groups.filter((g) => g.id !== groupId));
      this._selectedGroupId.set(null);
      this.notification.showSuccess('Groupe supprimé');
      await this.router.navigate(['/groups/mine']);
    } catch (err) {
      this._error.set(err instanceof Error ? err.message : 'Impossible de supprimer le groupe');
    } finally {
      this._submitting.set(false);
    }
  }
}
