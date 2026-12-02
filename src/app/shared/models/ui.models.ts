export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
  readonly emphasis?: 'primary' | 'secondary';
  readonly align?: 'start' | 'end';
}

export type DataTableRow = Readonly<Record<string, string | number | boolean | null | undefined>>;
