export interface DocumentVersion {
  id: string;
  document_id: string;
  version_no: number;
  storage_key: string;
  created_by: string;
  created_at: string;
}

export const defaultDocumentVersions: DocumentVersion[] = [
  { id: 'docv-001', document_id: 'doc-001', version_no: 1, storage_key: 's3://apex-docs/2026/11/hbl_0422_v1.pdf', created_by: 'usr-002', created_at: '2026-11-23T11:30:00Z' }
];
