import { ExportFormat, JobStatus } from '../types';

export interface ReportExport {
  id: string;
  company_id: string;
  report_id: string;
  requested_by: string;
  format: ExportFormat;
  document_id?: string;
  status: JobStatus;
  created_at: string;
}

export const defaultReportExports: ReportExport[] = [
  { id: 're-001', company_id: 'comp-001', report_id: 'rep-001', requested_by: 'usr-002', format: 'PDF', status: 'DONE', created_at: '2026-11-24T08:00:00Z' }
];
