export interface BookingCreditCheck {
  id: string;
  booking_id: string;
  customer_id: string;
  credit_limit: number;
  current_exposure: number;
  result: 'PASS' | 'FAIL' | 'OVERRIDDEN';
  overridden_by?: string;
  checked_at: string;
}

export const defaultBookingCreditChecks: BookingCreditCheck[] = [
  { id: 'bcc-001', booking_id: 'bk-001', customer_id: 'cust-001', credit_limit: 150000.00, current_exposure: 42100.00, result: 'PASS', checked_at: '2026-11-23T09:55:00Z' }
];
