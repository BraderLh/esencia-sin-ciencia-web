import { Injectable, signal } from '@angular/core';

export type NotificationTone = 'success' | 'info' | 'warning' | 'error';

export interface UiNotification {
  readonly id: number;
  readonly message: string;
  readonly tone: NotificationTone;
}

@Injectable({ providedIn: 'root' })
export class UiNotificationService {
  private readonly nextId = signal(0);
  private readonly entries = signal<readonly UiNotification[]>([]);

  readonly notifications = this.entries.asReadonly();

  show(message: string, tone: NotificationTone = 'info'): void {
    const id = this.nextId() + 1;
    this.nextId.set(id);
    this.entries.update((items) => [...items, { id, message, tone }]);
  }

  dismiss(id: number): void {
    this.entries.update((items) => items.filter((item) => item.id !== id));
  }
}
