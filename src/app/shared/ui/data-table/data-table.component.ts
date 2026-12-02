import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { DataTableColumn, DataTableRow } from '../../models/ui.models';

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DataTableComponent {
  readonly caption = input.required<string>();
  readonly columns = input<readonly DataTableColumn[]>([]);
  readonly rows = input<readonly DataTableRow[]>([]);
  readonly emptyMessage = input('No hay resultados para mostrar.');

  protected displayValue(row: DataTableRow, column: DataTableColumn): string {
    const value = row[column.key];

    if (value === null || value === undefined || value === '') {
      return '—';
    }

    if (typeof value === 'boolean') {
      return value ? 'Sí' : 'No';
    }

    return String(value);
  }
}
