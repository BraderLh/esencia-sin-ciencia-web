import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  templateUrl: './error-state.component.html',
  styleUrl: './error-state.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ErrorStateComponent {
  readonly title = input('No pudimos cargar esta información');
  readonly description = input('Inténtalo nuevamente. Si el problema continúa, comparte el código de referencia.');
  readonly correlationId = input<string | null>(null);
  readonly retryLabel = input('Reintentar');
  readonly retryLoading = input(false);
  readonly retryLoadingLabel = input('Reintentando...');
  readonly retryFeedback = input<string | null>(null);
  readonly retry = output<void>();
}
