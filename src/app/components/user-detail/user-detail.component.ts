import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss',
})
export class UserDetailComponent implements OnInit {
  user = signal<User | null>(null);
  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.userService.getUser(id).subscribe({
      next: (user) => {
        this.user.set(user);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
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
