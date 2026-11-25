import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface DocumentTemplate extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  document_type_id: string;
  name: string;
  body_html: string;
  variables: string[];
  branch_id?: string;
}

export const defaultDocumentTemplates: DocumentTemplate[] = [
  {
    id: 'tmpl-001',
    company_id: 'comp-001',
    document_type_id: 'dt-001',
    name: 'Standard Multimodal House Bill of Lading (FIATA format)',
    body_html: '<div class="hbl"><h1>APEX GLOBAL LOGISTICS</h1><p>Shipper: {{shipper_name}}</p></div>',
    variables: ['shipper_name', 'consignee_name', 'vessel_name', 'port_of_loading', 'port_of_discharge'],
    branch_id: 'br-001',
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2025-01-10T08:00:00Z',
    version: 1
  }
];
