import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-ui-donut-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './donut-progress.component.html',
  styleUrl: './donut-progress.component.scss',
})
export class DonutProgressComponent {
  readonly value = input<number>(0);
  readonly size = input<number>(112);

  protected readonly radius = 48;
  protected readonly circumference = 2 * Math.PI * this.radius;
  protected readonly clamped = computed(() => Math.min(100, Math.max(0, Math.round(this.value()))));
  protected readonly dashOffset = computed(
    () => this.circumference * (1 - this.clamped() / 100),
  );
}
