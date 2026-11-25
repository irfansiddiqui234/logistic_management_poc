import { AuditFields, VersionField } from '../types';

export interface InquiryItem extends AuditFields, VersionField {
  id: string;
  company_id: string;
  inquiry_id: string;
  description: string;
  quantity: number;
  weight_kg?: number;
  volume_cbm?: number;
  hs_code?: string;
  is_dangerous_goods: boolean;
  un_number?: string;
}

export const defaultInquiryItems: InquiryItem[] = [
  {
    id: 'inqi-001',
    company_id: 'comp-001',
    inquiry_id: 'inq-001',
    description: '40ft HC - Hot Rolled Steel Coils Grade A36',
    quantity: 4,
    weight_kg: 88000.00,
    volume_cbm: 140.00,
    hs_code: '7208.38.00',
    is_dangerous_goods: false,
    created_at: '2026-11-20T08:15:00Z',
    updated_at: '2026-11-20T08:15:00Z',
    version: 1
  }
];
