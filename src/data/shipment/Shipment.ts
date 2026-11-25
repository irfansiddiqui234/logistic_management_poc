import { TransportMode, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Shipment extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  booking_id: string;
  mode: TransportMode;
  master_bl_no?: string;
  house_bl_no?: string;
  awb_no?: string;
  status: 'CREATED' | 'PICKED_UP' | 'IN_TRANSIT' | 'AT_PORT' | 'CUSTOMS' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'EXCEPTION';
  current_location?: string;
  eta_revised?: string;
}

export const defaultShipments: Shipment[] = [
  {
    id: 'shp-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    doc_no: 'SHP-26-000890',
    booking_id: 'bk-001',
    mode: 'sea',
    master_bl_no: 'MAEU982173641',
    house_bl_no: 'APEX-BOM-DXB-0422',
    status: 'PICKED_UP',
    current_location: 'En route to JNPT Port Terminal 4',
    eta_revised: '2026-12-05T08:00:00Z',
    created_at: '2026-11-23T11:00:00Z',
    updated_at: '2026-11-24T07:30:00Z',
    version: 2
  }
];
