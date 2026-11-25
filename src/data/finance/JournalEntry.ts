import { AuditFields, VersionField } from '../types';

export interface JournalEntry extends AuditFields, VersionField {
  id: string;
  company_id: string;
  doc_no: string;
  fiscal_period_id: string;
  source_module: string;
  source_id: string;
  entry_date: string;
  posted_at?: string;
  posted_by?: string;
  status: 'draft' | 'posted' | 'reversed';
  reverses_entry_id?: string;
}

export const defaultJournalEntries: JournalEntry[] = [
  { id: 'je-001', company_id: 'comp-001', doc_no: 'JE-26-00441', fiscal_period_id: 'fp-001', source_module: 'Invoice', source_id: 'inv-001', entry_date: '2026-11-23', posted_at: '2026-11-23T17:00:00Z', posted_by: 'usr-004', status: 'posted', created_at: '2026-11-23T16:50:00Z', updated_at: '2026-11-23T17:00:00Z', version: 2 }
];
