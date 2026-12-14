import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ContributionsFacade } from '@features/contributions/application/facades/contributions.facade';
import { ProofUploaderComponent } from '../proof-uploader/proof-uploader.component';

export interface DeclarePaymentDialogData {
  readonly contributionId: number;
  readonly amountFormatted: string;
}

@Component({
  selector: 'app-declare-payment-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    ProofUploaderComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './declare-payment-dialog.component.html',
  styleUrl: './declare-payment-dialog.component.scss',
})
export class DeclarePaymentDialogComponent {
  protected readonly data = inject<DeclarePaymentDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<DeclarePaymentDialogComponent>);
  private readonly fb = inject(FormBuilder);
  protected readonly facade = inject(ContributionsFacade);

  protected selectedProofFile: File | null = null;

  protected readonly form = this.fb.nonNullable.group({
    paymentDate: [new Date().toISOString().slice(0, 10)],
    note: ['', [Validators.maxLength(300)]],
  });

  protected async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      return;
    }
    const raw = this.form.getRawValue();
    const ok = await this.facade.declare(this.data.contributionId, {
      paymentDate: raw.paymentDate || undefined,
      note: raw.note.trim() || undefined,
    });
    if (ok) {
      if (this.selectedProofFile) {
        await this.facade.uploadProof(this.data.contributionId, this.selectedProofFile);
      }
      this.dialogRef.close(true);
    }
  }
}
