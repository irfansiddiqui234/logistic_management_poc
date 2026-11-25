import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface PaymentReceived extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  customer_id: string;
  amount: number;
  currency: string;
  method: 'BANK_TRANSFER' | 'CHEQUE' | 'CARD' | 'CASH';
  bank_account_id?: string;
  received_at: string;
}

export const defaultPaymentsReceived: PaymentReceived[] = [
  { id: 'pay-001', company_id: 'comp-001', branch_id: 'br-001', doc_no: 'PAY-26-00091', customer_id: 'cust-001', amount: 5000.00, currency: 'USD', method: 'BANK_TRANSFER', bank_account_id: 'bank-001', received_at: '2026-11-24T10:00:00Z', created_at: '2026-11-24T10:00:00Z', updated_at: '2026-11-24T10:00:00Z', version: 1 }
];
