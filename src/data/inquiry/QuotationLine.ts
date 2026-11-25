export interface QuotationLine {
  id: string;
  quotation_id: string;
  line_no: number;
  charge_code: string;
  description: string;
  unit: string;
  quantity: number;
  unit_rate: number;
  amount: number;
  tax_code_id?: string;
  cost_amount?: number;
}

export const defaultQuotationLines: QuotationLine[] = [
  { id: 'ql-001', quotation_id: 'quot-001', line_no: 1, charge_code: 'BAS-FRT', description: 'Ocean Freight 40ft HC Nhava Sheva to Jebel Ali', unit: 'CONTAINER', quantity: 4, unit_rate: 1250.00, amount: 5000.00, tax_code_id: 'tax-001', cost_amount: 4100.00 },
  { id: 'ql-002', quotation_id: 'quot-001', line_no: 2, charge_code: 'THC-ORG', description: 'Origin THC Nhava Sheva', unit: 'CONTAINER', quantity: 4, unit_rate: 220.00, amount: 880.00, tax_code_id: 'tax-001', cost_amount: 720.00 },
  { id: 'ql-003', quotation_id: 'quot-001', line_no: 3, charge_code: 'BL-FEE', description: 'Bill of Lading documentation fee', unit: 'SHIPMENT', quantity: 1, unit_rate: 320.00, amount: 320.00, tax_code_id: 'tax-001', cost_amount: 80.00 }
];
