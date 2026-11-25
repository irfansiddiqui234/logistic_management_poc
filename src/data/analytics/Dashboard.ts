import { ReportVisibility, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Dashboard extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  owner_id: string;
  layout_json: Record<string, any>;
  visibility: ReportVisibility;
}

export const defaultDashboards: Dashboard[] = [
  { id: 'dash-001', company_id: 'comp-001', name: 'Executive Operations & Revenue Cockpit', owner_id: 'usr-001', layout_json: { grid: '3x2' }, visibility: 'COMPANY', created_at: '2026-10-01T08:00:00Z', updated_at: '2026-11-20T10:00:00Z', version: 2 }
];
