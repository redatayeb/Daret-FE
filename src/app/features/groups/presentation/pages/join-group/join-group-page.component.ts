import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { MembershipFacade } from '@features/groups/application/facades/membership.facade';

@Component({
  selector: 'app-join-group-page',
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
  templateUrl: './join-group-page.component.html',
  styleUrl: './join-group-page.component.scss',
})
export class JoinGroupPageComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly membershipFacade = inject(MembershipFacade);

  protected readonly form = this.fb.nonNullable.group({
    inviteCode: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9_-]{8}$/)]],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    void this.membershipFacade.joinGroup(this.form.getRawValue().inviteCode);
  }
}
