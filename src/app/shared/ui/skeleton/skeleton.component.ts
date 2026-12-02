import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkeletonComponent {
  readonly rows = input(3);
  readonly kind = input<'card' | 'line'>('line');

  protected readonly slots = computed(() => Array.from({ length: this.rows() }, (_, index) => index));
}
