export interface WarehouseBin {
  id: string;
  zone_id: string;
  code: string;
  capacity_m3: number;
  is_active: boolean;
}

export const defaultWarehouseBins: WarehouseBin[] = [
  { id: 'bin-001', zone_id: 'zone-001', code: 'A-01-01', capacity_m3: 12.0, is_active: true },
  { id: 'bin-002', zone_id: 'zone-001', code: 'A-01-02', capacity_m3: 12.0, is_active: true }
];
