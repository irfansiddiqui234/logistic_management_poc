import { InventoryDocumentStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface GoodsReceipt extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  doc_no: string;
  warehouse_id: string;
  shipment_id?: string;
  received_by: string;
  received_at: string;
  status: InventoryDocumentStatus;
}

export const defaultGoodsReceipts: GoodsReceipt[] = [
  { id: 'gr-001', company_id: 'comp-001', doc_no: 'GR-26-00412', warehouse_id: 'wh-001', shipment_id: 'shp-001', received_by: 'usr-003', received_at: '2026-11-23T14:30:00Z', status: 'FINAL', created_at: '2026-11-23T14:30:00Z', updated_at: '2026-11-23T16:00:00Z', version: 2 }
];
