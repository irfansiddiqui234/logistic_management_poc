import { ActiveStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Customer extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  customer_type: 'SHIPPER' | 'CONSIGNEE' | 'BOTH';
  tax_id?: string;
  credit_limit: number;
  credit_currency: string;
  payment_terms_days: number;
  owner_user_id?: string;
  portal_user_id?: string;
  status: ActiveStatus;
}

export const defaultCustomers: Customer[] = [
  {
    id: 'cust-001',
    company_id: 'comp-001',
    name: 'Tata Steel International Ltd.',
    customer_type: 'SHIPPER',
    tax_id: '27AABCT3518Q1ZV',
    credit_limit: 150000.00,
    credit_currency: 'USD',
    payment_terms_days: 30,
    owner_user_id: 'usr-002',
    status: 'active',
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2026-01-10T12:00:00Z',
    version: 1
  },
  {
    id: 'cust-002',
    company_id: 'comp-001',
    name: 'Samsung Electronics MEA FZE',
    customer_type: 'CONSIGNEE',
    tax_id: 'AE-TRN-1002345678',
    credit_limit: 250000.00,
    credit_currency: 'USD',
    payment_terms_days: 45,
    owner_user_id: 'usr-002',
    status: 'active',
    created_at: '2025-02-14T09:30:00Z',
    updated_at: '2026-01-15T14:20:00Z',
    version: 1
  },
  {
    id: 'cust-003',
    company_id: 'comp-001',
    name: 'Blue Horizon Commodities Trading Pte Ltd',
    customer_type: 'BOTH',
    tax_id: 'SG-202100889Z',
    credit_limit: 75000.00,
    credit_currency: 'USD',
    payment_terms_days: 15,
    owner_user_id: 'usr-002',
    status: 'active',
    created_at: '2025-04-10T11:00:00Z',
    updated_at: '2026-02-01T16:00:00Z',
    version: 1
  }
];
