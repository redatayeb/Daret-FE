import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

export type StatTone = 'green' | 'blue' | 'orange' | 'purple';

@Component({
  selector: 'app-ui-stat-card',
  imports: [MatIconModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly icon = input.required<string>();
  readonly tone = input<StatTone>('green');
  readonly deltaChip = input<string>('');
  readonly linkLabel = input<string>('');
  readonly linkTo = input<string | readonly string[] | null>(null);
}
