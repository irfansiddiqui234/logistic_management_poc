import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface BankAccount extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  bank_name: string;
  account_number_masked: string;
  currency: string;
  gl_account_id: string;
}

export const defaultBankAccounts: BankAccount[] = [
  { id: 'bank-001', company_id: 'comp-001', bank_name: 'Citibank N.A. (Commercial Banking)', account_number_masked: 'XXXX-XXXX-8910', currency: 'USD', gl_account_id: 'coa-001', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 }
];
