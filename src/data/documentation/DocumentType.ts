export interface DocumentType {
  id: string;
  code: 'BL' | 'AWB' | 'INVOICE' | 'PACKING_LIST' | 'CUSTOMS_DECLARATION' | 'POD' | 'CERT_OF_ORIGIN' | 'INSURANCE';
  name: string;
  requires_expiry: boolean;
  default_template_id?: string;
}

export const defaultDocumentTypes: DocumentType[] = [
  { id: 'dt-001', code: 'BL', name: 'Ocean Bill of Lading', requires_expiry: false, default_template_id: 'tmpl-001' },
  { id: 'dt-002', code: 'AWB', name: 'Air Waybill', requires_expiry: false, default_template_id: 'tmpl-002' },
  { id: 'dt-003', code: 'INVOICE', name: 'Commercial & Freight Invoice', requires_expiry: false },
  { id: 'dt-004', code: 'PACKING_LIST', name: 'Standard Packing List', requires_expiry: false },
  { id: 'dt-005', code: 'CUSTOMS_DECLARATION', name: 'Customs Declaration', requires_expiry: false },
  { id: 'dt-006', code: 'POD', name: 'Proof of Delivery Note', requires_expiry: false },
  { id: 'dt-007', code: 'CERT_OF_ORIGIN', name: 'Chamber Certificate of Origin', requires_expiry: true },
  { id: 'dt-008', code: 'INSURANCE', name: 'Marine Transit Policy', requires_expiry: true }
];
