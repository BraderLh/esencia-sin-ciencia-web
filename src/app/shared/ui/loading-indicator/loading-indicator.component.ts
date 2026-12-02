import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-loading-indicator',
  templateUrl: './loading-indicator.component.html',
  styleUrl: './loading-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingIndicatorComponent {
  readonly text = input('Cargando contenido');
  readonly size = input<'sm' | 'md'>('md');
  readonly showLabel = input(true);

  protected readonly classes = computed(() => `loading-indicator loading-indicator--${this.size()}`);
}
