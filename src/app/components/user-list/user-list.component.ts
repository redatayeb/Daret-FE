import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink, UserFormComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  users = signal<User[]>([]);
  loading = signal(true);
  showForm = signal(false);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  openForm(): void {
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }

  onUserCreated(user: User): void {
    this.users.update((current) => [...current, user]);
    this.showForm.set(false);
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  getAvatarColor(id: number): string {
    const colors = [
      'linear-gradient(135deg, #7c3aed, #a78bfa)',
      'linear-gradient(135deg, #06b6d4, #67e8f9)',
      'linear-gradient(135deg, #ec4899, #f9a8d4)',
      'linear-gradient(135deg, #10b981, #6ee7b7)',
      'linear-gradient(135deg, #f59e0b, #fcd34d)',
      'linear-gradient(135deg, #ef4444, #fca5a5)',
    ];
    return colors[id % colors.length];
  }
}
