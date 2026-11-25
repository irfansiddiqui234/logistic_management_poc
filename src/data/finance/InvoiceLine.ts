export interface InvoiceLine {
  id: string;
  invoice_id: string;
  line_no: number;
  charge_code: string;
  description: string;
  quantity: number;
  unit_rate: number;
  amount: number;
  tax_code_id?: string;
  account_id: string;
}

export const defaultInvoiceLines: InvoiceLine[] = [
  { id: 'il-001', invoice_id: 'inv-001', line_no: 1, charge_code: 'BAS-FRT', description: 'Ocean Freight 40ft HC Nhava Sheva to Jebel Ali', quantity: 4, unit_rate: 1250.00, amount: 5000.00, tax_code_id: 'tax-001', account_id: 'coa-004' }
];
