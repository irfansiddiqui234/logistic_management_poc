import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Territory extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  name: string;
  rule_json: Record<string, any>;
}

export const defaultTerritories: Territory[] = [
  {
    id: 'terr-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    name: 'Western India Industrial Belt (MH & GJ)',
    rule_json: { state_codes: ['MH', 'GJ'], primary_ports: ['INBOM'] },
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2025-01-10T08:00:00Z',
    version: 1
  }
];
