export interface BookingCharge {
  id: string;
  booking_id: string;
  charge_code: string;
  amount: number;
  currency: string;
  source_quotation_line_id?: string;
}

export const defaultBookingCharges: BookingCharge[] = [
  { id: 'bc-001', booking_id: 'bk-001', charge_code: 'BAS-FRT', amount: 5000.00, currency: 'USD', source_quotation_line_id: 'ql-001' },
  { id: 'bc-002', booking_id: 'bk-001', charge_code: 'THC-ORG', amount: 880.00, currency: 'USD', source_quotation_line_id: 'ql-002' },
  { id: 'bc-003', booking_id: 'bk-001', charge_code: 'BL-FEE', amount: 320.00, currency: 'USD', source_quotation_line_id: 'ql-003' }
];
