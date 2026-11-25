import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface CustomerAddress extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  customer_id: string;
  address_type: 'BILLING' | 'SHIPPING' | 'PICKUP' | 'DELIVERY';
  line1: string;
  line2?: string;
  city: string;
  postal_code?: string;
  country_code: string;
  latitude?: number;
  longitude?: number;
}

export const defaultCustomerAddresses: CustomerAddress[] = [
  {
    id: 'addr-001',
    company_id: 'comp-001',
    customer_id: 'cust-001',
    address_type: 'BILLING',
    line1: 'Bombay House, 24 Homi Mody Street',
    line2: 'Fort Financial District',
    city: 'Mumbai',
    postal_code: '400001',
    country_code: 'IND',
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2025-01-20T10:00:00Z',
    version: 1
  },
  {
    id: 'addr-002',
    company_id: 'comp-001',
    customer_id: 'cust-001',
    address_type: 'PICKUP',
    line1: 'Tarapur Industrial Area, MIDC Plot 42',
    city: 'Boisar',
    postal_code: '401506',
    country_code: 'IND',
    latitude: 19.8028,
    longitude: 72.7483,
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2025-01-20T10:00:00Z',
    version: 1
  },
  {
    id: 'addr-003',
    company_id: 'comp-001',
    customer_id: 'cust-002',
    address_type: 'DELIVERY',
    line1: 'Jebel Ali Free Zone South, Warehouse S-104',
    city: 'Dubai',
    postal_code: '00000',
    country_code: 'ARE',
    latitude: 24.9857,
    longitude: 55.0886,
    created_at: '2025-02-14T09:30:00Z',
    updated_at: '2025-02-14T09:30:00Z',
    version: 1
  }
];
