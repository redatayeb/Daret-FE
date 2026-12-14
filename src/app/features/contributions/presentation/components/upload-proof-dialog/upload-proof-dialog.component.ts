import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ProofViewModel } from '@features/contributions/application/models/contribution-view.model';
import { ProofUploaderComponent } from '../proof-uploader/proof-uploader.component';

export interface UploadProofDialogData {
  readonly contributionId: number;
  readonly existingProof: ProofViewModel | null;
}

@Component({
  selector: 'app-upload-proof-dialog',
  imports: [MatDialogModule, MatButtonModule, ProofUploaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './upload-proof-dialog.component.html',
})
export class UploadProofDialogComponent {
  protected readonly data = inject<UploadProofDialogData>(MAT_DIALOG_DATA);
  protected readonly dialogRef = inject(MatDialogRef<UploadProofDialogComponent>);
}
