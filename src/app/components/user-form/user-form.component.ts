import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  @Output() close = new EventEmitter<void>();
  @Output() userCreated = new EventEmitter<User>();

  form: FormGroup;
  submitting = signal(false);
  success = signal(false);

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {
    if (this.form.invalid || this.submitting()) return;

    this.submitting.set(true);
    this.userService
      .createUser({
        name: this.form.value.name,
        email: this.form.value.email,
      })
      .subscribe({
        next: (user) => {
          this.submitting.set(false);
          this.success.set(true);
          setTimeout(() => {
            this.userCreated.emit(user);
          }, 800);
        },
        error: () => {
          this.submitting.set(false);
        },
      });
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.close.emit();
    }
  }
}
