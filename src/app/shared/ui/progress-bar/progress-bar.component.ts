import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type ProgressTone = 'green' | 'blue' | 'purple' | 'orange';

@Component({
  selector: 'app-ui-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
})
export class ProgressBarComponent {
  readonly value = input<number>(0);
  readonly tone = input<ProgressTone>('green');
  readonly ariaLabel = input<string>('Progression');

  protected readonly clamped = computed(() => Math.min(100, Math.max(0, Math.round(this.value()))));
}
