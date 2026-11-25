export interface WarehouseZone {
  id: string;
  warehouse_id: string;
  code: string;
  temperature_class?: 'AMBIENT' | 'CHILLED' | 'FROZEN';
}

export const defaultWarehouseZones: WarehouseZone[] = [
  { id: 'zone-001', warehouse_id: 'wh-001', code: 'ZN-HEAVY-A', temperature_class: 'AMBIENT' },
  { id: 'zone-002', warehouse_id: 'wh-001', code: 'ZN-MEZZANINE-B', temperature_class: 'AMBIENT' }
];
