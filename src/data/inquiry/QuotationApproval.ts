import { ApprovalDecision } from '../types';

export interface QuotationApproval {
  id: string;
  quotation_id: string;
  approver_id: string;
  threshold_breached: 'MARGIN' | 'DISCOUNT' | 'VALUE';
  decision: ApprovalDecision;
  decided_at?: string;
  comments?: string;
}

export const defaultQuotationApprovals: QuotationApproval[] = [
  { id: 'qa-001', quotation_id: 'quot-001', approver_id: 'usr-001', threshold_breached: 'MARGIN', decision: 'APPROVED', decided_at: '2026-11-21T10:30:00Z', comments: 'Approved strategic pricing' }
];
