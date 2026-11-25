import { AuditFields, VersionField } from '../types';

export interface ShipmentException extends AuditFields, VersionField {
  id: string;
  company_id: string;
  shipment_id: string;
  exception_type: 'DAMAGE' | 'DELAY' | 'SHORTAGE' | 'REFUSED' | 'CUSTOMS_HOLD';
  description: string;
  resolution?: string;
  status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED';
}

export const defaultShipmentExceptions: ShipmentException[] = [
  { id: 'exp-001', company_id: 'comp-001', shipment_id: 'shp-001', exception_type: 'DELAY', description: 'Fog on expressway delayed pickup transit by 1.5 hrs', resolution: 'Rerouted via Old Highway; deadline met', status: 'RESOLVED', created_at: '2026-11-24T09:00:00Z', updated_at: '2026-11-24T11:00:00Z', version: 2 }
];
