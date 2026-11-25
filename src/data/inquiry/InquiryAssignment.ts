export interface InquiryAssignment {
  id: string;
  inquiry_id: string;
  user_id: string;
  assigned_at: string;
  assigned_by: string;
}

export const defaultInquiryAssignments: InquiryAssignment[] = [
  { id: 'ia-001', inquiry_id: 'inq-001', user_id: 'usr-002', assigned_at: '2026-11-20T08:30:00Z', assigned_by: 'usr-001' }
];
