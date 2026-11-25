import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Opportunity extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  customer_id: string;
  stage_id: string;
  title: string;
  expected_value: number;
  currency: string;
  probability: number;
  expected_close_date: string;
  owner_user_id: string;
  lost_reason?: string;
}

export const defaultOpportunities: Opportunity[] = [
  {
    id: 'opp-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    customer_id: 'cust-001',
    stage_id: 'stg-004',
    title: 'Annual Ocean Freight Contract - Mumbai to Jebel Ali (350 TEU)',
    expected_value: 320000.00,
    currency: 'USD',
    probability: 80,
    expected_close_date: '2026-12-15',
    owner_user_id: 'usr-002',
    created_at: '2026-10-01T08:00:00Z',
    updated_at: '2026-11-20T11:30:00Z',
    version: 2
  },
  {
    id: 'opp-002',
    company_id: 'comp-001',
    branch_id: 'br-002',
    customer_id: 'cust-002',
    stage_id: 'stg-003',
    title: 'Air Express Semiconductor Transit Q1 Replenishment',
    expected_value: 145000.00,
    currency: 'USD',
    probability: 60,
    expected_close_date: '2026-12-30',
    owner_user_id: 'usr-002',
    created_at: '2026-10-15T10:00:00Z',
    updated_at: '2026-11-22T09:15:00Z',
    version: 1
  }
];
