import { InventoryDocumentStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface StockTransfer extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  doc_no: string;
  from_warehouse_id: string;
  to_warehouse_id: string;
  status: InventoryDocumentStatus;
}

export const defaultStockTransfers: StockTransfer[] = [
  { id: 'st-001', doc_no: 'ST-26-00088', from_warehouse_id: 'wh-001', to_warehouse_id: 'wh-002', status: 'APPROVED', created_at: '2026-11-15T09:00:00Z', updated_at: '2026-11-15T11:00:00Z', version: 1 }
];
