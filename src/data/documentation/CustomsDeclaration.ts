import { AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface CustomsDeclaration extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  shipment_id: string;
  declaration_no: string;
  country_code: string;
  status: 'FILED' | 'UNDER_REVIEW' | 'CLEARED' | 'HELD';
  cleared_at?: string;
}

export const defaultCustomsDeclarations: CustomsDeclaration[] = [
  { id: 'cd-001', company_id: 'comp-001', shipment_id: 'shp-001', declaration_no: 'IN-SB-2026-990142', country_code: 'IND', status: 'CLEARED', cleared_at: '2026-11-24T05:45:00Z', created_at: '2026-11-23T14:00:00Z', updated_at: '2026-11-24T05:45:00Z', version: 2 }
];
