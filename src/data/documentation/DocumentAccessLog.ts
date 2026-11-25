export interface DocumentAccessLog {
  id: string;
  company_id: string;
  document_id: string;
  user_id: string;
  action: 'VIEW' | 'DOWNLOAD' | 'UPLOAD' | 'DELETE';
  accessed_at: string;
}

export const defaultDocumentAccessLogs: DocumentAccessLog[] = [
  { id: 'dal-001', company_id: 'comp-001', document_id: 'doc-001', user_id: 'usr-002', action: 'UPLOAD', accessed_at: '2026-11-23T11:30:00Z' }
];
