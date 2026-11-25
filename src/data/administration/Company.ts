import { ActiveStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Company extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  name: string;
  tax_id: string;
  base_currency: string;
  fiscal_year_start: string;
  status: ActiveStatus;
}

export const defaultCompanies: Company[] = [
  {
    id: 'comp-001',
    name: 'Apex Global Logistics Inc.',
    tax_id: 'US-EIN-987654321',
    base_currency: 'USD',
    fiscal_year_start: '2026-01-01',
    status: 'active',
    created_at: '2025-01-10T08:00:00Z',
    created_by: 'usr-001',
    updated_at: '2026-01-02T10:30:00Z',
    version: 1
  },
  {
    id: 'comp-002',
    name: 'Pacific Horizon Freight Solutions Ltd.',
    tax_id: 'SG-UEN-202319876K',
    base_currency: 'SGD',
    fiscal_year_start: '2026-04-01',
    status: 'active',
    created_at: '2025-03-15T09:15:00Z',
    created_by: 'usr-001',
    updated_at: '2026-01-05T11:00:00Z',
    version: 1
  },
  {
    id: 'comp-003',
    name: 'Trans-Eurasia Cargo Express BV',
    tax_id: 'NL-BTW-889123450B01',
    base_currency: 'EUR',
    fiscal_year_start: '2026-01-01',
    status: 'active',
    created_at: '2025-05-20T11:00:00Z',
    created_by: 'usr-001',
    updated_at: '2026-01-10T14:00:00Z',
    version: 1
  }
];
