import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RoundViewModel } from '@features/rounds/application/models/round-view.model';
import { FrenchDatePipe } from '@shared/pipes/french-date.pipe';
import { MadCurrencyPipe } from '@shared/pipes/mad-currency.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { StatusChipComponent, StatusTone } from '@shared/ui/status-chip/status-chip.component';

@Component({
  selector: 'app-rounds-timeline',
  imports: [
    MatIconModule,
    TranslatePipe,
    MadCurrencyPipe,
    FrenchDatePipe,
    StatusChipComponent,
    SkeletonComponent,
    EmptyStateComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './rounds-timeline.component.html',
  styleUrl: './rounds-timeline.component.scss',
})
export class RoundsTimelineComponent {
  readonly rounds = input.required<readonly RoundViewModel[]>();
  readonly loading = input<boolean>(false);
  readonly error = input<string | null>(null);

  protected statusKey(status: RoundViewModel['status']): string {
    switch (status) {
      case 'CURRENT':
        return 'status.current';
      case 'CLOSED':
        return 'status.closed';
      default:
        return 'status.upcoming';
    }
  }

  protected statusTone(status: RoundViewModel['status']): StatusTone {
    switch (status) {
      case 'CURRENT':
        return 'warning';
      case 'CLOSED':
        return 'success';
      default:
        return 'neutral';
    }
  }
}
