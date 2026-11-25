export interface TaxTransaction {
  id: string;
  company_id: string;
  tax_code_id: string;
  document_type: string;
  document_id: string;
  taxable_amount: number;
  tax_amount: number;
  fiscal_period_id: string;
}

export const defaultTaxTransactions: TaxTransaction[] = [
  { id: 'tt-001', company_id: 'comp-001', tax_code_id: 'tax-001', document_type: 'Invoice', document_id: 'inv-001', taxable_amount: 6200.00, tax_amount: 1116.00, fiscal_period_id: 'fp-001' }
];
