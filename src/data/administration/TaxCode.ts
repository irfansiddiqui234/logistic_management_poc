export interface TaxCode {
  id: string;
  company_id: string;
  country_code: string;
  name: string;
  rate: number;
  tax_type: 'GST' | 'VAT' | 'NONE';
}

export const defaultTaxCodes: TaxCode[] = [
  { id: 'tax-001', company_id: 'comp-001', country_code: 'IND', name: 'India GST - Freight 18%', rate: 0.18, tax_type: 'GST' },
  { id: 'tax-002', company_id: 'comp-001', country_code: 'ARE', name: 'UAE VAT Standard 5%', rate: 0.05, tax_type: 'VAT' },
  { id: 'tax-003', company_id: 'comp-001', country_code: 'SGP', name: 'Singapore GST 9%', rate: 0.09, tax_type: 'GST' },
  { id: 'tax-004', company_id: 'comp-001', country_code: 'USA', name: 'Zero-Rated International Export', rate: 0.00, tax_type: 'NONE' }
];
