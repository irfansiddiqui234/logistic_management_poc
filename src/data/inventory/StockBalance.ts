import { AuditFields, VersionField } from '../types';

export interface StockBalance extends AuditFields, VersionField {
  id: string;
  company_id: string;
  item_id: string;
  warehouse_id: string;
  bin_id?: string;
  lot_no?: string;
  quantity_on_hand: number;
  quantity_reserved: number;
  quantity_available: number;
}

export const defaultStockBalances: StockBalance[] = [
  { id: 'sb-001', company_id: 'comp-001', item_id: 'itm-001', warehouse_id: 'wh-001', bin_id: 'bin-001', lot_no: 'LOT-TATA-26B', quantity_on_hand: 20.0, quantity_reserved: 4.0, quantity_available: 16.0, created_at: '2026-11-01T08:00:00Z', updated_at: '2026-11-24T06:30:00Z', version: 3 }
];
