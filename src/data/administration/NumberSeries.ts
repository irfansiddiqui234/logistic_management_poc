export interface NumberSeries {
  id: string;
  company_id: string;
  module: string;
  prefix: string;
  next_value: number;
  reset_period: 'NEVER' | 'YEARLY' | 'MONTHLY';
  padding: number;
}

export const defaultNumberSeries: NumberSeries[] = [
  { id: 'ns-001', company_id: 'comp-001', module: 'Inquiry', prefix: 'INQ-26-', next_value: 1045, reset_period: 'YEARLY', padding: 5 },
  { id: 'ns-002', company_id: 'comp-001', module: 'Quotation', prefix: 'QT-26-', next_value: 2021, reset_period: 'YEARLY', padding: 5 },
  { id: 'ns-003', company_id: 'comp-001', module: 'Booking', prefix: 'BK-26-', next_value: 508, reset_period: 'YEARLY', padding: 5 },
  { id: 'ns-004', company_id: 'comp-001', module: 'Shipment', prefix: 'SHP-26-', next_value: 890, reset_period: 'YEARLY', padding: 6 },
  { id: 'ns-005', company_id: 'comp-001', module: 'Invoice', prefix: 'INV-26-', next_value: 3012, reset_period: 'YEARLY', padding: 6 }
];
