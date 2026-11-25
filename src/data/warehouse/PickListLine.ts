export interface PickListLine {
  id: string;
  pick_list_id: string;
  item_id: string;
  bin_id: string;
  quantity_required: number;
  quantity_picked: number;
}

export const defaultPickListLines: PickListLine[] = [
  { id: 'pll-001', pick_list_id: 'pl-001', item_id: 'itm-001', bin_id: 'bin-001', quantity_required: 4, quantity_picked: 4 }
];
