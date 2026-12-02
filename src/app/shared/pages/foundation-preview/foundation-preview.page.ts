import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UiNotificationService } from '../../../core/services/ui-notification.service';
import { DataTableColumn, DataTableRow } from '../../models/ui.models';
import { ButtonComponent } from '../../ui/button/button.component';
import { DataTableComponent } from '../../ui/data-table/data-table.component';
import { EmptyStateComponent } from '../../ui/empty-state/empty-state.component';
import { ErrorStateComponent } from '../../ui/error-state/error-state.component';
import { AppInputComponent } from '../../ui/input/input.component';
import { LoadingIndicatorComponent } from '../../ui/loading-indicator/loading-indicator.component';
import { ModalComponent } from '../../ui/modal/modal.component';
import { SkeletonComponent } from '../../ui/skeleton/skeleton.component';
import { StatusBadgeComponent } from '../../ui/status-badge/status-badge.component';

@Component({
  selector: 'app-foundation-preview-page',
  imports: [
    ReactiveFormsModule,
    ButtonComponent,
    DataTableComponent,
    EmptyStateComponent,
    ErrorStateComponent,
    AppInputComponent,
    LoadingIndicatorComponent,
    ModalComponent,
    SkeletonComponent,
    StatusBadgeComponent
  ],
  templateUrl: './foundation-preview.page.html',
  styleUrl: './foundation-preview.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FoundationPreviewPage {
  private readonly notifications = inject(UiNotificationService);
  private readonly modal = viewChild.required(ModalComponent);

  readonly email = new FormControl('', { nonNullable: true });
  readonly feedback = signal('Los controles de demostración no guardan información.');
  readonly emptyActionLoading = signal(false);
  readonly emptyActionFeedback = signal<string | null>(null);
  readonly retryActionLoading = signal(false);
  readonly retryActionFeedback = signal<string | null>(null);

  readonly tableColumns: readonly DataTableColumn[] = [
    { key: 'reference', label: 'Referencia', emphasis: 'primary' },
    { key: 'status', label: 'Estado' },
    { key: 'updated', label: 'Actualizado', align: 'end' }
  ];

  readonly tableRows: readonly DataTableRow[] = [
    { reference: 'SC-001', status: 'Disponible', updated: 'Hoy' },
    { reference: 'SC-002', status: 'En revisión', updated: 'Ayer' },
    { reference: 'SC-003', status: 'Pausado', updated: '27 nov.' }
  ];

  showFeedback(message: string): void {
    this.feedback.set(message);
    this.notifications.show(message, 'success');
  }

  openModal(): void {
    this.modal().show();
  }

  exploreCatalog(): void {
    this.emptyActionLoading.set(true);
    this.emptyActionFeedback.set(null);

    window.setTimeout(() => {
      this.emptyActionLoading.set(false);
      this.emptyActionFeedback.set('Catálogo preparado para la siguiente subfase.');
      this.showFeedback('Se completó la demostración de acción vacía.');
    }, 600);
  }

  retryRequest(): void {
    this.retryActionLoading.set(true);
    this.retryActionFeedback.set(null);

    window.setTimeout(() => {
      this.retryActionLoading.set(false);
      this.retryActionFeedback.set('Conexión restablecida en modo demostración.');
      this.showFeedback('Se completó la demostración de reintento.');
    }, 600);
  }

  onModalClosed(): void {
    this.feedback.set('El modal se cerró correctamente.');
  }
}
