import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface ChartOfAccount extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  code: string;
  name: string;
  account_type: 'asset' | 'liability' | 'equity' | 'income' | 'expense';
  parent_id?: string;
}

export const defaultChartOfAccounts: ChartOfAccount[] = [
  { id: 'coa-001', company_id: 'comp-001', code: '1100', name: 'Cash and Bank Balances', account_type: 'asset', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'coa-002', company_id: 'comp-001', code: '1200', name: 'Accounts Receivable - Trade', account_type: 'asset', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'coa-003', company_id: 'comp-001', code: '2100', name: 'Accounts Payable - Trade & Carrier', account_type: 'liability', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'coa-004', company_id: 'comp-001', code: '4100', name: 'Freight Logistics Operating Revenue', account_type: 'income', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 }
];
