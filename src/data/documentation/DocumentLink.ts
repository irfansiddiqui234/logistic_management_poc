export interface DocumentLink {
  id: string;
  company_id: string;
  document_id: string;
  entity_type: 'BOOKING' | 'SHIPMENT' | 'INVOICE' | 'CUSTOMER' | 'VENDOR' | 'GOODS_RECEIPT' | 'QUOTATION' | 'INQUIRY';
  entity_id: string;
}

export const defaultDocumentLinks: DocumentLink[] = [
  { id: 'dlink-001', company_id: 'comp-001', document_id: 'doc-001', entity_type: 'SHIPMENT', entity_id: 'shp-001' }
];
