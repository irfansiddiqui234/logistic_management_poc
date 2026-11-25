import { UserType, ActiveStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface User extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  user_type: UserType;
  email: string;
  phone?: string;
  full_name: string;
  status: ActiveStatus;
  mfa_enabled: boolean;
  last_login_at?: string;
  department_id?: string;
}

export const defaultUsers: User[] = [
  {
    id: 'usr-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    user_type: 'SUPER_ADMIN',
    email: 'admin@apexlogistics.com',
    phone: '+91-9820011223',
    full_name: 'Irfan Siddiqui',
    status: 'active',
    mfa_enabled: true,
    last_login_at: '2026-11-24T08:30:00Z',
    department_id: 'dept-001',
    created_at: '2025-01-10T08:00:00Z',
    updated_at: '2026-11-24T08:30:00Z',
    version: 2
  },
  {
    id: 'usr-002',
    company_id: 'comp-001',
    branch_id: 'br-001',
    user_type: 'SALES_MANAGER',
    email: 'rajesh.sharma@apexlogistics.com',
    phone: '+91-9820044556',
    full_name: 'Rajesh Sharma',
    status: 'active',
    mfa_enabled: true,
    last_login_at: '2026-11-23T14:15:00Z',
    department_id: 'dept-002',
    created_at: '2025-01-15T09:00:00Z',
    updated_at: '2026-11-23T14:15:00Z',
    version: 1
  },
  {
    id: 'usr-003',
    company_id: 'comp-001',
    branch_id: 'br-001',
    user_type: 'OPERATIONS_MANAGER',
    email: 'priya.nair@apexlogistics.com',
    phone: '+91-9820099887',
    full_name: 'Priya Nair',
    status: 'active',
    mfa_enabled: false,
    last_login_at: '2026-11-24T06:45:00Z',
    department_id: 'dept-001',
    created_at: '2025-02-01T10:00:00Z',
    updated_at: '2026-11-24T06:45:00Z',
    version: 1
  },
  {
    id: 'usr-004',
    company_id: 'comp-001',
    branch_id: 'br-001',
    user_type: 'FINANCE_CONTROLLER',
    email: 'amit.deshmukh@apexlogistics.com',
    phone: '+91-9820077665',
    full_name: 'Amit Deshmukh',
    status: 'active',
    mfa_enabled: true,
    last_login_at: '2026-11-22T17:20:00Z',
    department_id: 'dept-003',
    created_at: '2025-02-10T11:00:00Z',
    updated_at: '2026-11-22T17:20:00Z',
    version: 1
  },
  {
    id: 'usr-005',
    company_id: 'comp-001',
    branch_id: 'br-001',
    user_type: 'WAREHOUSE_MANAGER',
    email: 'vikram.jadhav@apexlogistics.com',
    phone: '+91-9820033441',
    full_name: 'Vikram Jadhav',
    status: 'active',
    mfa_enabled: false,
    last_login_at: '2026-11-24T07:10:00Z',
    department_id: 'dept-001',
    created_at: '2025-02-15T09:00:00Z',
    updated_at: '2026-11-24T07:10:00Z',
    version: 1
  }
];
