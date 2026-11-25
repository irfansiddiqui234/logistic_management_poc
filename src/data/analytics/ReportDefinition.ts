import { ReportVisibility, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface ReportDefinition extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  module: string;
  query_json: Record<string, any>;
  columns_json: string[];
  filters_json: Record<string, any>;
  owner_id: string;
  visibility: ReportVisibility;
}

export const defaultReportDefinitions: ReportDefinition[] = [
  { id: 'rep-001', company_id: 'comp-001', name: 'Monthly Lane Profitability & Margin Realization', module: 'Commercial', query_json: { groupBy: ['lane_origin_port', 'lane_destination_port'] }, columns_json: ['Lane', 'TEU Count', 'Gross Revenue', 'Carrier Cost', 'Net Margin %'], filters_json: { date_range: 'LAST_30_DAYS' }, owner_id: 'usr-002', visibility: 'COMPANY', created_at: '2026-10-01T08:00:00Z', updated_at: '2026-10-01T08:00:00Z', version: 1 }
];
