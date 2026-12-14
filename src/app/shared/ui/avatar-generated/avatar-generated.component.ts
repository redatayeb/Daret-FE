import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const GRADIENTS = [
  'linear-gradient(135deg, #0B6B3F, #16A368)',
  'linear-gradient(135deg, #2F80ED, #56CCF2)',
  'linear-gradient(135deg, #7C4DFF, #B388FF)',
  'linear-gradient(135deg, #F2994A, #F2C94C)',
  'linear-gradient(135deg, #0F766E, #2DD4BF)',
];

@Component({
  selector: 'app-ui-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './avatar-generated.component.html',
  styleUrl: './avatar-generated.component.scss',
})
export class AvatarGeneratedComponent {
  readonly name = input.required<string>();
  readonly size = input<number>(40);
  readonly shape = input<'circle' | 'square'>('circle');

  protected readonly initials = computed(() => {
    const parts = this.name()
      .trim()
      .split(/\s+/)
      .filter((p) => p.length > 0);
    if (parts.length === 0) {
      return 'D';
    }
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return `${parts[0][0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
  });

  protected readonly background = computed(() => {
    const text = this.name();
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    }
    return GRADIENTS[hash % GRADIENTS.length] ?? GRADIENTS[0];
  });
}
