import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Lead extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  company_name: string;
  contact_name?: string;
  email?: string;
  phone?: string;
  source: 'REFERRAL' | 'WEB' | 'EVENT' | 'COLD_OUTREACH' | 'PARTNER';
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'DISQUALIFIED';
  score: number;
  assigned_to?: string;
  converted_customer_id?: string;
}

export const defaultLeads: Lead[] = [
  {
    id: 'lead-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    company_name: 'Mahindra Heavy Engineering Division',
    contact_name: 'Sunil Joshi',
    email: 's.joshi@mahindra-heavy.com',
    phone: '+91-9833441122',
    source: 'WEB',
    status: 'QUALIFIED',
    score: 85,
    assigned_to: 'usr-002',
    created_at: '2026-11-01T09:00:00Z',
    updated_at: '2026-11-10T14:00:00Z',
    version: 2
  },
  {
    id: 'lead-002',
    company_id: 'comp-001',
    branch_id: 'br-001',
    company_name: 'Tata Steel International Ltd.',
    contact_name: 'Vikram Singhania',
    email: 'vikram.s@tatasteel.com',
    source: 'REFERRAL',
    status: 'CONVERTED',
    score: 95,
    assigned_to: 'usr-002',
    converted_customer_id: 'cust-001',
    created_at: '2025-01-12T10:00:00Z',
    updated_at: '2025-01-20T10:00:00Z',
    version: 3
  }
];
