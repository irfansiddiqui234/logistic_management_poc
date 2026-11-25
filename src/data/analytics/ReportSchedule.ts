import { ExportFormat, AuditFields, VersionField } from '../types';

export interface ReportSchedule extends AuditFields, VersionField {
  id: string;
  company_id: string;
  report_id: string;
  cron_expression: string;
  recipients: string[];
  format: ExportFormat;
  is_active: boolean;
}

export const defaultReportSchedules: ReportSchedule[] = [
  { id: 'rs-001', company_id: 'comp-001', report_id: 'rep-001', cron_expression: '0 8 * * 1', recipients: ['admin@apexlogistics.com'], format: 'XLSX', is_active: true, created_at: '2026-10-01T08:00:00Z', updated_at: '2026-10-01T08:00:00Z', version: 1 }
];
