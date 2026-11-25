export interface InquirySla {
  inquiry_id: string;
  first_response_due: string;
  resolution_due: string;
  first_responded_at?: string;
  breached: boolean;
}

export const defaultInquirySlas: InquirySla[] = [
  {
    inquiry_id: 'inq-001',
    first_response_due: '2026-11-20T12:15:00Z',
    resolution_due: '2026-11-21T16:00:00Z',
    first_responded_at: '2026-11-20T09:00:00Z',
    breached: false
  }
];
