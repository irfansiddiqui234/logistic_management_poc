export interface ReorderRule {
  id: string;
  item_id: string;
  warehouse_id: string;
  min_quantity: number;
  max_quantity: number;
}

export const defaultReorderRules: ReorderRule[] = [
  { id: 'rr-001', item_id: 'itm-001', warehouse_id: 'wh-001', min_quantity: 5.0, max_quantity: 40.0 }
];
