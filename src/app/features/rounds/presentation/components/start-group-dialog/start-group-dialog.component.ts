import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { RoundsFacade } from '@features/rounds/application/facades/rounds.facade';

export interface StartGroupDialogMember {
  readonly id: number;
  readonly fullName: string;
  readonly email: string;
}

export interface StartGroupDialogData {
  readonly groupId: number;
  readonly groupName: string;
  readonly members: readonly StartGroupDialogMember[];
}

@Component({
  selector: 'app-start-group-dialog',
  imports: [
    FormsModule,
    MatDialogModule,
    MatRadioModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    CdkDropList,
    CdkDrag,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './start-group-dialog.component.html',
  styleUrl: './start-group-dialog.component.scss',
})
export class StartGroupDialogComponent {
  protected readonly data = inject<StartGroupDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<StartGroupDialogComponent>);
  protected readonly roundsFacade = inject(RoundsFacade);

  protected payoutOrder: 'RANDOM' | 'MANUAL' = 'RANDOM';
  protected readonly orderedMembers = signal<StartGroupDialogMember[]>([...this.data.members]);

  protected onDrop(event: CdkDragDrop<StartGroupDialogMember[]>): void {
    const updated = [...this.orderedMembers()];
    moveItemInArray(updated, event.previousIndex, event.currentIndex);
    this.orderedMembers.set(updated);
  }

  protected async onConfirm(): Promise<void> {
    const orderedIds = this.orderedMembers().map((m) => m.id);
    const groupMemberIds = this.data.members.map((m) => m.id);

    const started = await this.roundsFacade.startGroup({
      groupId: this.data.groupId,
      payoutOrder: this.payoutOrder,
      orderedMemberIds: this.payoutOrder === 'MANUAL' ? orderedIds : undefined,
      groupMemberIds,
    });

    if (started) {
      this.dialogRef.close(true);
    }
  }
}
