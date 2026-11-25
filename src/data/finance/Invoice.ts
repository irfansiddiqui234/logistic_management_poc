import { BillingStatus, AuditFields, VersionField, SoftDeleteFields } from '../types';

export interface Invoice extends AuditFields, VersionField, SoftDeleteFields {
  id: string;
  company_id: string;
  branch_id: string;
  doc_no: string;
  booking_id?: string;
  shipment_id?: string;
  customer_id: string;
  invoice_date: string;
  due_date: string;
  currency: string;
  subtotal: number;
  tax_total: number;
  total: number;
  balance_due: number;
  status: BillingStatus;
}

export const defaultInvoices: Invoice[] = [
  {
    id: 'inv-001',
    company_id: 'comp-001',
    branch_id: 'br-001',
    doc_no: 'INV-26-003012',
    booking_id: 'bk-001',
    shipment_id: 'shp-001',
    customer_id: 'cust-001',
    invoice_date: '2026-11-23',
    due_date: '2026-12-23',
    currency: 'USD',
    subtotal: 6200.00,
    tax_total: 1116.00,
    total: 7316.00,
    balance_due: 7316.00,
    status: 'ISSUED',
    created_at: '2026-11-23T16:00:00Z',
    updated_at: '2026-11-23T16:00:00Z',
    version: 1
  }
];
