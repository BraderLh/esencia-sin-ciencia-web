import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  output,
  viewChild
} from '@angular/core';

let modalInstanceId = 0;

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalComponent implements AfterViewInit {
  readonly title = input.required<string>();
  readonly open = input(false);
  readonly dismissible = input(true);
  readonly closed = output<void>();

  protected readonly headingId = `modal-heading-${++modalInstanceId}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private viewInitialized = false;

  constructor() {
    effect(() => {
      const shouldOpen = this.open();

      if (this.viewInitialized) {
        queueMicrotask(() => this.syncOpenState(shouldOpen));
      }
    });
  }

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    this.syncOpenState(this.open());
  }

  show(): void {
    const dialog = this.dialog().nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  close(): void {
    const dialog = this.dialog().nativeElement;

    if (dialog.open) {
      dialog.close();
    }
  }

  protected handleCancel(event: Event): void {
    if (!this.dismissible()) {
      event.preventDefault();
    }
  }

  protected handleClose(): void {
    this.closed.emit();
  }

  private syncOpenState(shouldOpen: boolean): void {
    const dialog = this.dialog().nativeElement;

    if (shouldOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!shouldOpen && dialog.open) {
      dialog.close();
    }
  }
}
