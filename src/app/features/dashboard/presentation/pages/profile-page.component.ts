import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthFacade } from '@features/identity/application/facades/auth.facade';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { AvatarGeneratedComponent } from '@shared/ui/avatar-generated/avatar-generated.component';
import { CardComponent } from '@shared/ui/card/card.component';

@Component({
  selector: 'app-profile-page',
  imports: [
    MatButtonModule,
    MatIconModule,
    TranslatePipe,
    CardComponent,
    AvatarGeneratedComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
})
export class ProfilePageComponent {
  protected readonly authFacade = inject(AuthFacade);
}
