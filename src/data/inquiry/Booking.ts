import { ServiceType, Incoterm, BookingStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Booking extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  quotation_id?: string;
  customer_id: string;
  shipper_id: string;
  consignee_id: string;
  service_type: ServiceType;
  incoterm: Incoterm;
  etd?: string;
  eta?: string;
  status: BookingStatus;
  booked_by: string;
  currency: string;
  total_value: number;
}

export const defaultBookings: Booking[] = [
  {
    id: 'bk-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    doc_no: 'BK-26-00508',
    quotation_id: 'quot-001',
    customer_id: 'cust-001',
    shipper_id: 'cust-001',
    consignee_id: 'cust-002',
    service_type: 'FCL',
    incoterm: 'CIF',
    etd: '2026-11-28T18:00:00Z',
    eta: '2026-12-05T06:00:00Z',
    status: 'CONFIRMED',
    booked_by: 'usr-002',
    currency: 'USD',
    total_value: 7316.00,
    created_at: '2026-11-22T16:00:00Z',
    updated_at: '2026-11-23T10:00:00Z',
    version: 2
  }
];
