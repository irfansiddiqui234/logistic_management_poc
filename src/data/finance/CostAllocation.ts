export interface CostAllocation {
  id: string;
  shipment_id: string;
  cost_center_id: string;
  percentage: number;
}

export const defaultCostAllocations: CostAllocation[] = [
  { id: 'ca-001', shipment_id: 'shp-001', cost_center_id: 'cc-001', percentage: 100.00 }
];
