import { AuditFields, VersionField } from '../types';

export interface FiscalPeriod extends AuditFields, VersionField {
  id: string;
  company_id: string;
  name: string;
  period_start: string;
  period_end: string;
  status: 'open' | 'closed' | 'locked';
}

export const defaultFiscalPeriods: FiscalPeriod[] = [
  { id: 'fp-001', company_id: 'comp-001', name: 'FY2026-Q4', period_start: '2026-10-01', period_end: '2026-12-31', status: 'open', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z', version: 1 }
];
