import { ServiceType, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface RateCard extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  vendor_id?: string;
  lane_origin_port: string;
  lane_destination_port: string;
  service_type: ServiceType;
  valid_from: string;
  valid_to: string;
  currency: string;
}

export const defaultRateCards: RateCard[] = [
  { id: 'rc-001', company_id: 'comp-001', vendor_id: 'vend-001', lane_origin_port: 'INBOM', lane_destination_port: 'AEJEA', service_type: 'FCL', valid_from: '2026-10-01', valid_to: '2026-12-31', currency: 'USD', created_at: '2026-09-28T09:00:00Z', updated_at: '2026-09-28T09:00:00Z', version: 1 }
];
