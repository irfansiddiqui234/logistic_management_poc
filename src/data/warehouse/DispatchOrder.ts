import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface DispatchOrder extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  doc_no: string;
  warehouse_id: string;
  shipment_id?: string;
  status: 'OPEN' | 'PICKING' | 'PACKED' | 'DISPATCHED';
}

export const defaultDispatchOrders: DispatchOrder[] = [
  { id: 'do-001', company_id: 'comp-001', doc_no: 'DO-26-00199', warehouse_id: 'wh-001', shipment_id: 'shp-001', status: 'DISPATCHED', created_at: '2026-11-24T05:00:00Z', updated_at: '2026-11-24T06:30:00Z', version: 2 }
];
