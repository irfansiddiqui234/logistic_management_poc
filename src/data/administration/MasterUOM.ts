export interface MasterUOM {
  code: string;
  name: string;
  dimension: 'weight' | 'volume' | 'count' | 'length';
  base_factor: number;
}

export const defaultMasterUOMs: MasterUOM[] = [
  { code: 'KG', name: 'Kilogram', dimension: 'weight', base_factor: 1.0 },
  { code: 'MT', name: 'Metric Ton', dimension: 'weight', base_factor: 1000.0 },
  { code: 'CBM', name: 'Cubic Meter', dimension: 'volume', base_factor: 1.0 },
  { code: 'PCS', name: 'Pieces', dimension: 'count', base_factor: 1.0 },
  { code: 'PAL', name: 'Standard Pallet', dimension: 'count', base_factor: 1.0 }
];
