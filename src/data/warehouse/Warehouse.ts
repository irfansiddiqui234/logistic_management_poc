import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Warehouse extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  name: string;
  address: string;
  warehouse_type: 'BONDED' | 'GENERAL' | 'COLD';
  capacity_m3: number;
}

export const defaultWarehouses: Warehouse[] = [
  { id: 'wh-001', company_id: 'comp-001', branch_id: 'br-001', name: 'Bhiwandi Central Fulfillment Depot', address: 'National Highway 3, Bhiwandi, Maharashtra 421302', warehouse_type: 'GENERAL', capacity_m3: 35000.00, created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'wh-002', company_id: 'comp-001', branch_id: 'br-002', name: 'DWC Freezone Bonded Logistics Park', address: 'Warehouse Block C, Dubai South Logistics City', warehouse_type: 'BONDED', capacity_m3: 50000.00, created_at: '2025-02-01T08:00:00Z', updated_at: '2025-02-01T08:00:00Z', version: 1 }
];
