import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Role extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  is_system: boolean;
}

export const defaultRoles: Role[] = [
  { id: 'role-001', company_id: 'comp-001', name: 'Executive Management', is_system: true, created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'role-002', company_id: 'comp-001', name: 'Freight Operations Lead', is_system: true, created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'role-003', company_id: 'comp-001', name: 'Billing & Audit Specialist', is_system: false, created_at: '2025-02-15T09:00:00Z', updated_at: '2025-02-15T09:00:00Z', version: 1 }
];
