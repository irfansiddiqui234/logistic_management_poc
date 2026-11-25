import { InventoryDocumentStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface StockAdjustment extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  doc_no: string;
  reason: string;
  approved_by?: string;
  status: InventoryDocumentStatus;
}

export const defaultStockAdjustments: StockAdjustment[] = [
  { id: 'sa-001', doc_no: 'ADJ-26-00012', reason: 'Annual physical count reconciliation cycle 1', approved_by: 'usr-001', status: 'FINAL', created_at: '2026-10-31T17:00:00Z', updated_at: '2026-11-01T09:00:00Z', version: 1 }
];
