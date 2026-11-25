export interface StockCountLine {
  id: string;
  count_id: string;
  item_id: string;
  bin_id?: string;
  system_quantity: number;
  counted_quantity: number;
  variance: number;
}

export const defaultStockCountLines: StockCountLine[] = [
  { id: 'scl-001', count_id: 'sc-001', item_id: 'itm-001', bin_id: 'bin-001', system_quantity: 20.0, counted_quantity: 20.0, variance: 0.0 }
];
