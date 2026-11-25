import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface VendorPayment extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  doc_no: string;
  vendor_id: string;
  amount: number;
  currency: string;
  bank_account_id: string;
  paid_at: string;
}

export const defaultVendorPayments: VendorPayment[] = [
  { id: 'vp-001', company_id: 'comp-001', doc_no: 'VP-26-00108', vendor_id: 'vend-001', amount: 4820.00, currency: 'USD', bank_account_id: 'bank-001', paid_at: '2026-11-24T12:00:00Z', created_at: '2026-11-24T12:00:00Z', updated_at: '2026-11-24T12:00:00Z', version: 1 }
];
