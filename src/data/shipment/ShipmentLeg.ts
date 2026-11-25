export interface ShipmentLeg {
  id: string;
  shipment_id: string;
  sequence: number;
  leg_type: 'PICKUP' | 'LINEHAUL' | 'DELIVERY';
  carrier_vendor_id?: string;
  vehicle_id?: string;
  driver_id?: string;
  planned_start?: string;
  actual_start?: string;
  planned_end?: string;
  actual_end?: string;
}

export const defaultShipmentLegs: ShipmentLeg[] = [
  { id: 'sleg-001', shipment_id: 'shp-001', sequence: 1, leg_type: 'PICKUP', carrier_vendor_id: 'vend-003', vehicle_id: 'veh-001', driver_id: 'drv-001', planned_start: '2026-11-24T06:00:00Z', actual_start: '2026-11-24T06:20:00Z', planned_end: '2026-11-24T18:00:00Z' },
  { id: 'sleg-002', shipment_id: 'shp-001', sequence: 2, leg_type: 'LINEHAUL', carrier_vendor_id: 'vend-001', planned_start: '2026-11-28T18:00:00Z', planned_end: '2026-12-05T06:00:00Z' }
];
