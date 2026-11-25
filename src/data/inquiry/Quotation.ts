import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Quotation extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  inquiry_id?: string;
  customer_id: string;
  opportunity_id?: string;
  valid_from: string;
  valid_to: string;
  currency: string;
  fx_rate: number;
  subtotal: number;
  tax_total: number;
  total: number;
  margin_percent: number;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'SENT' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  approved_by?: string;
  approved_at?: string;
}

export const defaultQuotations: Quotation[] = [
  {
    id: 'quot-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    doc_no: 'QT-26-02021',
    inquiry_id: 'inq-001',
    customer_id: 'cust-001',
    opportunity_id: 'opp-001',
    valid_from: '2026-11-21',
    valid_to: '2026-12-05',
    currency: 'USD',
    fx_rate: 1.0,
    subtotal: 6200.00,
    tax_total: 1116.00,
    total: 7316.00,
    margin_percent: 18.5,
    status: 'ACCEPTED',
    approved_by: 'usr-001',
    approved_at: '2026-11-21T10:30:00Z',
    created_at: '2026-11-21T09:45:00Z',
    updated_at: '2026-11-22T15:00:00Z',
    version: 1
  }
];
