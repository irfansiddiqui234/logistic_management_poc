export interface AuditLog {
  id: string;
  company_id: string;
  actor_id?: string;
  entity: string;
  entity_id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'STATUS_CHANGE' | 'LOGIN' | 'EXPORT';
  before_json?: Record<string, any>;
  after_json?: Record<string, any>;
  ip_address?: string;
  occurred_at: string;
}

export const defaultAuditLogs: AuditLog[] = [
  {
    id: 'aud-001',
    company_id: 'comp-001',
    actor_id: 'usr-001',
    entity: 'Booking',
    entity_id: 'bk-001',
    action: 'STATUS_CHANGE',
    before_json: { status: 'DRAFT' },
    after_json: { status: 'CONFIRMED' },
    ip_address: '103.21.144.12',
    occurred_at: '2026-11-23T11:20:00Z'
  },
  {
    id: 'aud-002',
    company_id: 'comp-001',
    actor_id: 'usr-002',
    entity: 'Quotation',
    entity_id: 'quot-001',
    action: 'CREATE',
    after_json: { doc_no: 'QT-26-02021', total: 7316.00 },
    ip_address: '103.21.144.15',
    occurred_at: '2026-11-21T09:45:00Z'
  }
];
