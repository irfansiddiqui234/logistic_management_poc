import { AuditFields, VersionField } from '../types';

export interface SalesActivity extends AuditFields, VersionField {
  id: string;
  company_id: string;
  activity_type: 'CALL' | 'MEETING' | 'EMAIL' | 'VISIT' | 'TASK';
  entity_type: 'CUSTOMER' | 'LEAD' | 'OPPORTUNITY' | 'INQUIRY';
  entity_id: string;
  due_at?: string;
  completed_at?: string;
  outcome?: string;
  owner_user_id: string;
}

export const defaultSalesActivities: SalesActivity[] = [
  {
    id: 'act-001',
    company_id: 'comp-001',
    activity_type: 'MEETING',
    entity_type: 'OPPORTUNITY',
    entity_id: 'opp-001',
    due_at: '2026-11-20T14:00:00Z',
    completed_at: '2026-11-20T15:30:00Z',
    outcome: 'Reviewed volume discount slabs; client agreed to draft SLA',
    owner_user_id: 'usr-002',
    created_at: '2026-11-18T10:00:00Z',
    updated_at: '2026-11-20T15:30:00Z',
    version: 2
  }
];
