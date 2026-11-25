import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface IntegrationConnection extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  provider: string;
  auth_type: 'API_KEY' | 'OAUTH2' | 'BASIC';
  credentials_ref: string;
  status: 'ACTIVE' | 'PAUSED' | 'ERROR';
  last_sync_at?: string;
}

export const defaultIntegrationConnections: IntegrationConnection[] = [
  { id: 'conn-001', company_id: 'comp-001', provider: 'Maersk EDI Tracking API', auth_type: 'OAUTH2', credentials_ref: 'vault://keys/maersk_prod', status: 'ACTIVE', last_sync_at: '2026-11-24T10:00:00Z', created_at: '2025-01-10T08:00:00Z', updated_at: '2026-11-24T10:00:00Z', version: 1 }
];
