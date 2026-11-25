export interface StockMovement {
  id: string;
  company_id: string;
  item_id: string;
  from_bin_id?: string;
  to_bin_id?: string;
  quantity: number;
  movement_type: 'RECEIPT' | 'DISPATCH' | 'TRANSFER' | 'ADJUSTMENT';
  reference_type: string;
  reference_id: string;
  unit_cost?: number;
  moved_at: string;
  moved_by: string;
}

export const defaultStockMovements: StockMovement[] = [
  { id: 'sm-001', company_id: 'comp-001', item_id: 'itm-001', from_bin_id: 'bin-001', quantity: 4.0, movement_type: 'DISPATCH', reference_type: 'DispatchOrder', reference_id: 'do-001', unit_cost: 1025.00, moved_at: '2026-11-24T06:30:00Z', moved_by: 'usr-003' }
];
