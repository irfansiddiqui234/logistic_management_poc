import { ServiceType, Incoterm, InquiryStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Inquiry extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  source: 'WEB' | 'EMAIL' | 'PHONE' | 'WHATSAPP' | 'WALK_IN';
  customer_id?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  service_type: ServiceType;
  origin_port_code?: string;
  destination_port_code?: string;
  origin_text?: string;
  destination_text?: string;
  incoterm?: Incoterm;
  cargo_summary: string;
  status: InquiryStatus;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';
  received_at: string;
  assigned_to?: string;
}

export const defaultInquiries: Inquiry[] = [
  {
    id: 'inq-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    doc_no: 'INQ-26-01045',
    source: 'EMAIL',
    customer_id: 'cust-001',
    contact_name: 'Vikram Singhania',
    contact_email: 'vikram.s@tatasteel.com',
    service_type: 'FCL',
    origin_port_code: 'INBOM',
    destination_port_code: 'AEJEA',
    incoterm: 'CIF',
    cargo_summary: '4 x 40ft High Cube containers of Hot Rolled Steel Coils',
    status: 'QUOTED',
    priority: 'HIGH',
    received_at: '2026-11-20T08:15:00Z',
    assigned_to: 'usr-002',
    created_at: '2026-11-20T08:15:00Z',
    updated_at: '2026-11-21T10:00:00Z',
    version: 2
  },
  {
    id: 'inq-002',
    company_id: 'comp-001',
    branch_id: 'br-001',
    doc_no: 'INQ-26-01046',
    source: 'WEB',
    customer_id: 'cust-002',
    contact_name: 'Tariq Al-Mansoor',
    contact_email: 't.mansoor@samsung-mea.com',
    service_type: 'AIR_FREIGHT',
    origin_port_code: 'BOM-AIR',
    destination_port_code: 'DXB-AIR',
    incoterm: 'DAP',
    cargo_summary: '12 pallets of semiconductor components (Temp sensitive 15-25C)',
    status: 'IN_PROGRESS',
    priority: 'URGENT',
    received_at: '2026-11-23T09:30:00Z',
    assigned_to: 'usr-002',
    created_at: '2026-11-23T09:30:00Z',
    updated_at: '2026-11-23T11:00:00Z',
    version: 1
  }
];
