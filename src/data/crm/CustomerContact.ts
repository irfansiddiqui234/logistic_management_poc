import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface CustomerContact extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  customer_id: string;
  name: string;
  email?: string;
  phone?: string;
  job_role?: string;
  is_primary: boolean;
}

export const defaultCustomerContacts: CustomerContact[] = [
  {
    id: 'cont-001',
    company_id: 'comp-001',
    customer_id: 'cust-001',
    name: 'Vikram Singhania',
    email: 'vikram.s@tatasteel.com',
    phone: '+91-9820123456',
    job_role: 'Head of Global Logistics & Supply Chain',
    is_primary: true,
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2025-01-20T10:00:00Z',
    version: 1
  },
  {
    id: 'cont-002',
    company_id: 'comp-001',
    customer_id: 'cust-002',
    name: 'Tariq Al-Mansoor',
    email: 't.mansoor@samsung-mea.com',
    phone: '+971-4-8899770',
    job_role: 'Logistics Procurement Director',
    is_primary: true,
    created_at: '2025-02-14T09:30:00Z',
    updated_at: '2025-02-14T09:30:00Z',
    version: 1
  }
];
