export interface QuotationVersion {
  id: string;
  quotation_id: string;
  version_no: number;
  snapshot_json: Record<string, any>;
  created_by: string;
  created_at: string;
}

export const defaultQuotationVersions: QuotationVersion[] = [
  { id: 'qv-001', quotation_id: 'quot-001', version_no: 1, snapshot_json: { doc_no: 'QT-26-02021', total: 7316.00 }, created_by: 'usr-002', created_at: '2026-11-21T10:30:00Z' }
];
