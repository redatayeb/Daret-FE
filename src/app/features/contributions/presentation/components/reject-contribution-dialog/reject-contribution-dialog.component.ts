import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ContributionsFacade } from '@features/contributions/application/facades/contributions.facade';

export interface RejectContributionDialogData {
  readonly contributionId: number;
  readonly memberName: string;
}

@Component({
  selector: 'app-reject-contribution-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reject-contribution-dialog.component.html',
  styleUrl: './reject-contribution-dialog.component.scss',
})
export class RejectContributionDialogComponent {
  protected readonly data = inject<RejectContributionDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<RejectContributionDialogComponent>);
  private readonly fb = inject(FormBuilder);
  protected readonly facade = inject(ContributionsFacade);

  protected readonly form = this.fb.nonNullable.group({
    reason: ['', [Validators.required, Validators.maxLength(300)]],
  });

  protected async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const ok = await this.facade.reject(
      this.data.contributionId,
      this.form.getRawValue().reason,
    );
    if (ok) {
      this.dialogRef.close(true);
    }
  }
}
