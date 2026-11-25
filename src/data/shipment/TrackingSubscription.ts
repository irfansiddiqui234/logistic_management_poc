import { AuditFields, VersionField } from '../types';

export interface TrackingSubscription extends AuditFields, VersionField {
  id: string;
  company_id: string;
  shipment_id: string;
  customer_id: string;
  channel: 'EMAIL' | 'SMS' | 'PORTAL';
  is_active: boolean;
}

export const defaultTrackingSubscriptions: TrackingSubscription[] = [
  { id: 'ts-001', company_id: 'comp-001', shipment_id: 'shp-001', customer_id: 'cust-001', channel: 'EMAIL', is_active: true, created_at: '2026-11-23T11:00:00Z', updated_at: '2026-11-23T11:00:00Z', version: 1 }
];
