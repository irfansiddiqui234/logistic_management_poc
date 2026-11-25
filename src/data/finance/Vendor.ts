import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Vendor extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  name: string;
  vendor_type: 'CARRIER' | 'AGENT' | 'WAREHOUSE' | 'TRUCKER' | 'CUSTOMS_BROKER';
  tax_id?: string;
  payment_terms_days: number;
  bank_details_ref?: string;
  portal_user_id?: string;
}

export const defaultVendors: Vendor[] = [
  { id: 'vend-001', company_id: 'comp-001', name: 'Maersk Line A/S (India)', vendor_type: 'CARRIER', tax_id: '27AABCM1122D1ZP', payment_terms_days: 15, bank_details_ref: 'vault://vendor-bank/maersk_inr', created_at: '2025-01-10T08:00:00Z', updated_at: '2025-01-10T08:00:00Z', version: 1 },
  { id: 'vend-002', company_id: 'comp-001', name: 'Emirates SkyCargo ME', vendor_type: 'CARRIER', tax_id: 'AE-TRN-9988112233', payment_terms_days: 30, created_at: '2025-01-15T09:00:00Z', updated_at: '2025-01-15T09:00:00Z', version: 1 },
  { id: 'vend-003', company_id: 'comp-001', name: 'FastTrack Intermodal Haulage Corp', vendor_type: 'TRUCKER', tax_id: '27AABCF4433E1ZQ', payment_terms_days: 21, created_at: '2025-02-01T10:00:00Z', updated_at: '2025-02-01T10:00:00Z', version: 1 }
];
