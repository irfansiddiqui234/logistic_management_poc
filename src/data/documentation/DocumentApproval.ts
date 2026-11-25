import { ApprovalDecision } from '../types';

export interface DocumentApproval {
  id: string;
  document_id: string;
  approver_id: string;
  decision: ApprovalDecision;
  decided_at?: string;
}

export const defaultDocumentApprovals: DocumentApproval[] = [
  { id: 'da-001', document_id: 'doc-001', approver_id: 'usr-001', decision: 'APPROVED', decided_at: '2026-11-23T11:35:00Z' }
];
