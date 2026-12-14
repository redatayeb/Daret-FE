import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { GroupsFacade } from '@features/groups/application/facades/groups.facade';

@Component({
  selector: 'app-create-group-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './create-group-page.component.html',
  styleUrl: './create-group-page.component.scss',
})
export class CreateGroupPageComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly groupsFacade = inject(GroupsFacade);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    description: ['', [Validators.maxLength(500)]],
    monthlyAmount: [1000, [Validators.required, Validators.min(1)]],
    maxMembers: [6, [Validators.required, Validators.min(2), Validators.max(100)]],
    startDate: [''],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    void this.groupsFacade.createGroup({
      name: raw.name,
      description: raw.description.trim() || undefined,
      monthlyAmount: raw.monthlyAmount,
      maxMembers: raw.maxMembers,
      startDate: raw.startDate || undefined,
    });
  }
}
