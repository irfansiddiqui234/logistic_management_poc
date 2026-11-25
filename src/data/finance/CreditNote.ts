import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface CreditNote extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  doc_no: string;
  invoice_id: string;
  amount: number;
  reason: string;
  approved_by?: string;
}

export const defaultCreditNotes: CreditNote[] = [
  { id: 'cn-001', company_id: 'comp-001', doc_no: 'CN-26-00015', invoice_id: 'inv-001', amount: 200.00, reason: 'Volume adjustment rebate', approved_by: 'usr-001', created_at: '2026-11-24T11:00:00Z', updated_at: '2026-11-24T11:00:00Z', version: 1 }
];
