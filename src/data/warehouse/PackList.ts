import { AuditFields, VersionField } from '../types';

export interface PackList extends AuditFields, VersionField {
  id: string;
  company_id: string;
  dispatch_order_id: string;
  package_count: number;
  total_weight_kg: number;
  document_id?: string;
}

export const defaultPackLists: PackList[] = [
  { id: 'pkl-001', company_id: 'comp-001', dispatch_order_id: 'do-001', package_count: 4, total_weight_kg: 88000.00, document_id: 'doc-002', created_at: '2026-11-24T06:10:00Z', updated_at: '2026-11-24T06:10:00Z', version: 1 }
];
