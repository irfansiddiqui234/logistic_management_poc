import { JobStatus, AuditFields, VersionField } from '../types';

export interface DocumentGenerationJob extends AuditFields, VersionField {
  id: string;
  company_id: string;
  template_id: string;
  entity_type: string;
  entity_id: string;
  output_document_id?: string;
  status: JobStatus;
  error_message?: string;
}

export const defaultDocumentGenerationJobs: DocumentGenerationJob[] = [
  { id: 'dgj-001', company_id: 'comp-001', template_id: 'tmpl-001', entity_type: 'Shipment', entity_id: 'shp-001', output_document_id: 'doc-001', status: 'DONE', created_at: '2026-11-23T11:29:45Z', updated_at: '2026-11-23T11:30:00Z', version: 1 }
];
