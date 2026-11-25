import { InquiryStatus } from '../types';

export interface InquiryStatusHistory {
  id: string;
  inquiry_id: string;
  from_status?: InquiryStatus;
  to_status: InquiryStatus;
  changed_by: string;
  changed_at: string;
  reason?: string;
}

export const defaultInquiryStatusHistories: InquiryStatusHistory[] = [
  { id: 'ish-001', inquiry_id: 'inq-001', from_status: 'NEW', to_status: 'ASSIGNED', changed_by: 'usr-001', changed_at: '2026-11-20T08:30:00Z', reason: 'Assigned to Rajesh Sharma' },
  { id: 'ish-002', inquiry_id: 'inq-001', from_status: 'ASSIGNED', to_status: 'IN_PROGRESS', changed_by: 'usr-002', changed_at: '2026-11-20T09:00:00Z', reason: 'Requested spot rates' },
  { id: 'ish-003', inquiry_id: 'inq-001', from_status: 'IN_PROGRESS', to_status: 'QUOTED', changed_by: 'usr-002', changed_at: '2026-11-21T10:00:00Z', reason: 'Quotation sent' }
];
