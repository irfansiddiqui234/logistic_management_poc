export interface JournalLine {
  id: string;
  entry_id: string;
  account_id: string;
  cost_center_id?: string;
  debit: number;
  credit: number;
  currency: string;
  fx_rate: number;
  customer_id?: string;
  vendor_id?: string;
}

export const defaultJournalLines: JournalLine[] = [
  { id: 'jl-001', entry_id: 'je-001', account_id: 'coa-002', debit: 7316.00, credit: 0.00, currency: 'USD', fx_rate: 1.0, customer_id: 'cust-001' },
  { id: 'jl-002', entry_id: 'je-001', account_id: 'coa-004', cost_center_id: 'cc-001', debit: 0.00, credit: 6200.00, currency: 'USD', fx_rate: 1.0 },
  { id: 'jl-003', entry_id: 'je-001', account_id: 'coa-003', debit: 0.00, credit: 1116.00, currency: 'USD', fx_rate: 1.0 }
];
