export interface Notification {
  id: string;
  company_id: string;
  user_id: string;
  type: string;
  payload: Record<string, any>;
  read_at?: string;
  created_at: string;
}

export const defaultNotifications: Notification[] = [
  {
    id: 'notif-001',
    company_id: 'comp-001',
    user_id: 'usr-002',
    type: 'SLA_WARNING',
    payload: { message: 'Inquiry INQ-26-01045 resolution SLA expires in 2 hours', inquiry_id: 'inq-001' },
    created_at: '2026-11-24T10:00:00Z'
  },
  {
    id: 'notif-002',
    company_id: 'comp-001',
    user_id: 'usr-001',
    type: 'APPROVAL_REQUEST',
    payload: { message: 'Quotation QT-26-02021 special customer discount requires approval', quotation_id: 'quot-001' },
    read_at: '2026-11-24T11:00:00Z',
    created_at: '2026-11-24T09:30:00Z'
  }
];
