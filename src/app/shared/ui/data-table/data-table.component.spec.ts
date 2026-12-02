import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTableComponent } from './data-table.component';

describe('DataTableComponent', () => {
  let fixture: ComponentFixture<DataTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTableComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DataTableComponent);
    fixture.componentRef.setInput('caption', 'Inventario de demostración');
    fixture.componentRef.setInput('columns', [
      { key: 'sku', label: 'SKU', emphasis: 'primary' },
      { key: 'available', label: 'Disponible', align: 'end' }
    ]);
  });

  it('renders rows and their responsive labels', () => {
    fixture.componentRef.setInput('rows', [{ sku: 'ESC-001', available: 12 }]);
    fixture.detectChanges();

    const cells = fixture.nativeElement.querySelectorAll('tbody td') as NodeListOf<HTMLTableCellElement>;

    expect(cells).toHaveLength(2);
    expect(cells[0].getAttribute('data-label')).toBe('SKU');
    expect(cells[1].textContent).toContain('12');
  });

  it('renders its empty message when no rows are supplied', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No hay resultados para mostrar.');
  });
});
