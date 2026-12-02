import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { ButtonSize, ButtonVariant } from '../../models/ui.models';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly href = input<string | null>(null);
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly fullWidth = input(false);
  readonly clicked = output<MouseEvent>();

  protected readonly classes = computed(
    () =>
      `ui-button ui-button--${this.variant()} ui-button--${this.size()}${this.fullWidth() ? ' ui-button--full' : ''}`
  );

  protected readonly isDisabled = computed(() => this.disabled() || this.loading());

  protected onAnchorClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.clicked.emit(event);
  }

  protected onButtonClick(event: MouseEvent): void {
    this.clicked.emit(event);
  }
}
