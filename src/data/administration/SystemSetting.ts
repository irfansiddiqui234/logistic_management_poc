export interface SystemSetting {
  id: string;
  company_id: string;
  key: string;
  value_json: Record<string, any>;
}

export const defaultSystemSettings: SystemSetting[] = [
  { id: 'set-001', company_id: 'comp-001', key: 'sla.inquiry.first_response_hours', value_json: { hours: 4, auto_escalate: true } },
  { id: 'set-002', company_id: 'comp-001', key: 'commercial.quotation.default_validity_days', value_json: { ocean_days: 14, air_days: 7 } },
  { id: 'set-003', company_id: 'comp-001', key: 'finance.credit_check.strict_mode', value_json: { block_booking_on_breach: true, allow_override_role: 'role-001' } }
];
