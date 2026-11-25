export interface GoodsReceiptLine {
  id: string;
  receipt_id: string;
  item_id: string;
  quantity_expected: number;
  quantity_received: number;
  lot_no?: string;
  bin_id?: string;
}

export const defaultGoodsReceiptLines: GoodsReceiptLine[] = [
  { id: 'grl-001', receipt_id: 'gr-001', item_id: 'itm-001', quantity_expected: 4, quantity_received: 4, lot_no: 'LOT-TATA-26B', bin_id: 'bin-001' }
];
