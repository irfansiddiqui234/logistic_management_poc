import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface ItemCategory extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  parent_id?: string;
  name: string;
}

export const defaultItemCategories: ItemCategory[] = [
  { id: 'cat-001', company_id: 'comp-001', name: 'Metals & Industrial Raw Materials', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'cat-002', company_id: 'comp-001', name: 'Electronics & Semiconductors', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 }
];
