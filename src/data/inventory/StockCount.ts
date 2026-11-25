import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface StockCount extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  warehouse_id: string;
  scheduled_at: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED';
}

export const defaultStockCounts: StockCount[] = [
  { id: 'sc-001', warehouse_id: 'wh-001', scheduled_at: '2026-12-01T08:00:00Z', status: 'SCHEDULED', created_at: '2026-11-20T10:00:00Z', updated_at: '2026-11-20T10:00:00Z', version: 1 }
];
