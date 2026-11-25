export interface ChargeCode {
  code: string;
  description: string;
  applies_to: 'FREIGHT' | 'HANDLING' | 'CUSTOMS' | 'DOCUMENTATION' | 'OTHER';
  default_tax_code_id?: string;
}

export const defaultChargeCodes: ChargeCode[] = [
  { code: 'BAS-FRT', description: 'Basic Ocean Freight', applies_to: 'FREIGHT', default_tax_code_id: 'tax-001' },
  { code: 'THC-ORG', description: 'Terminal Handling Charges - Origin', applies_to: 'HANDLING', default_tax_code_id: 'tax-001' },
  { code: 'THC-DST', description: 'Terminal Handling Charges - Destination', applies_to: 'HANDLING', default_tax_code_id: 'tax-002' },
  { code: 'BL-FEE', description: 'Bill of Lading Issuance Fee', applies_to: 'DOCUMENTATION', default_tax_code_id: 'tax-001' },
  { code: 'CUS-EXP', description: 'Export Customs Brokerage & Clearance', applies_to: 'CUSTOMS', default_tax_code_id: 'tax-001' }
];
