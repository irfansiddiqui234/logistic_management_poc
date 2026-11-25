import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Driver extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  user_id: string;
  license_no: string;
  license_expiry: string;
  current_vehicle_id?: string;
}

export const defaultDrivers: Driver[] = [
  { id: 'drv-001', company_id: 'comp-001', branch_id: 'br-001', user_id: 'usr-003', license_no: 'DL-MH04-201800921', license_expiry: '2028-09-15', current_vehicle_id: 'veh-001', created_at: '2025-01-15T09:00:00Z', updated_at: '2025-01-15T09:00:00Z', version: 1 }
];
