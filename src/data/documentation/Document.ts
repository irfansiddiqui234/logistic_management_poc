import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Document extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  document_type_id: string;
  file_name: string;
  storage_key: string;
  mime_type: string;
  size_bytes: number;
  checksum_sha256: string;
  expires_on?: string;
  uploaded_by: string;
  uploaded_at: string;
}

export const defaultDocuments: Document[] = [
  {
    id: 'doc-001',
    company_id: 'comp-001',
    document_type_id: 'dt-001',
    file_name: 'HBL_APEX_BOM_DXB_0422.pdf',
    storage_key: 's3://apex-docs/2026/11/hbl_0422.pdf',
    mime_type: 'application/pdf',
    size_bytes: 485120,
    checksum_sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    uploaded_by: 'usr-002',
    uploaded_at: '2026-11-23T11:30:00Z',
    created_at: '2026-11-23T11:30:00Z',
    updated_at: '2026-11-23T11:30:00Z',
    version: 1
  }
];
