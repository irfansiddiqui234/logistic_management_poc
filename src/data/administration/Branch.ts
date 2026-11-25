import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Branch extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  address: string;
  country_code: string;
  is_hq: boolean;
  timezone: string;
}

export const defaultBranches: Branch[] = [
  {
    id: 'br-001',
    company_id: 'comp-001',
    name: 'Mumbai Central Gateway (HQ)',
    address: 'Bld 4A, Nariman Point, Mumbai, Maharashtra 400021',
    country_code: 'IND',
    is_hq: true,
    timezone: 'Asia/Kolkata',
    created_at: '2025-01-10T08:00:00Z',
    created_by: 'usr-001',
    updated_at: '2026-01-02T10:00:00Z',
    version: 1
  },
  {
    id: 'br-002',
    company_id: 'comp-001',
    name: 'Dubai Logistics City Branch',
    address: 'Office 302, DWC Aviation District, Dubai',
    country_code: 'ARE',
    is_hq: false,
    timezone: 'Asia/Dubai',
    created_at: '2025-02-01T08:00:00Z',
    created_by: 'usr-001',
    updated_at: '2026-01-02T10:00:00Z',
    version: 1
  },
  {
    id: 'br-003',
    company_id: 'comp-001',
    name: 'Singapore Changi Air & Sea Hub',
    address: '7 Air Cargo Road, Changi Airport, Singapore 819661',
    country_code: 'SGP',
    is_hq: false,
    timezone: 'Asia/Singapore',
    created_at: '2025-02-15T08:00:00Z',
    created_by: 'usr-001',
    updated_at: '2026-01-02T10:00:00Z',
    version: 1
  }
];
