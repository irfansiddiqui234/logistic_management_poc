import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface CostCenter extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  code: string;
  name: string;
}

export const defaultCostCenters: CostCenter[] = [
  { id: 'cc-001', company_id: 'comp-001', branch_id: 'br-001', code: 'CC-MUM-OCEAN', name: 'Mumbai Ocean Freight Division', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 }
];
