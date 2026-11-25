import { BillingStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface VendorBill extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  vendor_id: string;
  shipment_id?: string;
  bill_date: string;
  due_date: string;
  currency: string;
  total: number;
  balance_due: number;
  status: BillingStatus;
}

export const defaultVendorBills: VendorBill[] = [
  { id: 'vb-001', company_id: 'comp-001', branch_id: 'br-001', doc_no: 'VB-MSK-2026-904', vendor_id: 'vend-001', shipment_id: 'shp-001', bill_date: '2026-11-23', due_date: '2026-12-08', currency: 'USD', total: 4820.00, balance_due: 4820.00, status: 'ISSUED', created_at: '2026-11-23T14:00:00Z', updated_at: '2026-11-23T14:00:00Z', version: 1 }
];
