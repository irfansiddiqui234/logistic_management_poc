import { UserType, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface CommissionPlan extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  applies_to: 'ROLE' | 'USER';
  target_user_type?: UserType;
  target_user_id?: string;
  rate_percent: number;
  tier_json?: Record<string, any>;
}

export const defaultCommissionPlans: CommissionPlan[] = [
  {
    id: 'comm-001',
    company_id: 'comp-001',
    name: 'Sales Executive Standard Incentive 2026',
    applies_to: 'ROLE',
    target_user_type: 'SALES_EXECUTIVE',
    rate_percent: 2.50,
    tier_json: { threshold_1: 50000, rate_1: 2.5, threshold_2: 150000, rate_2: 3.5 },
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
    version: 1
  }
];
