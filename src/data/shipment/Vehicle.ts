import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Vehicle extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  registration_no: string;
  vehicle_type: string;
  capacity_kg: number;
  ownership: 'OWNED' | 'HIRED';
  is_active: boolean;
}

export const defaultVehicles: Vehicle[] = [
  { id: 'veh-001', company_id: 'comp-001', branch_id: 'br-001', registration_no: 'MH-04-GP-8890', vehicle_type: 'Tata Prima 40-Ton Multi-Axle Trailer', capacity_kg: 40000.00, ownership: 'OWNED', is_active: true, created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 }
];
