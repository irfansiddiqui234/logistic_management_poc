import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Item extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  sku: string;
  name: string;
  category_id?: string;
  uom_code: string;
  hs_code?: string;
  dg_class?: string;
  valuation_method: 'FIFO' | 'AVERAGE' | 'STANDARD';
  standard_cost?: number;
  reorder_point?: number;
}

export const defaultItems: Item[] = [
  { id: 'itm-001', company_id: 'comp-001', sku: 'SKU-STL-COIL-40HC', name: 'Hot Rolled Steel Coil 40ft High Cube Unit', category_id: 'cat-001', uom_code: 'PAL', hs_code: '7208.38.00', valuation_method: 'FIFO', standard_cost: 1025.00, reorder_point: 5, created_at: '2025-01-15T09:00:00Z', updated_at: '2025-01-15T09:00:00Z', version: 1 }
];
