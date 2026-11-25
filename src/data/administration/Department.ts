import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Department extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  name: string;
}

export const defaultDepartments: Department[] = [
  {
    id: 'dept-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    name: 'Ocean & Air Freight Operations',
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2026-01-01T08:00:00Z',
    version: 1
  },
  {
    id: 'dept-002',
    company_id: 'comp-001',
    branch_id: 'br-001',
    name: 'Commercial Sales & Business Dev',
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2026-01-01T08:00:00Z',
    version: 1
  },
  {
    id: 'dept-003',
    company_id: 'comp-001',
    branch_id: 'br-001',
    name: 'Finance & Accounts',
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2026-01-01T08:00:00Z',
    version: 1
  },
  {
    id: 'dept-004',
    company_id: 'comp-001',
    branch_id: 'br-001',
    name: 'Customs & Documentation Compliance',
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2026-01-01T08:00:00Z',
    version: 1
  }
];
