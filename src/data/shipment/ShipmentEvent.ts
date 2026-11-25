export interface ShipmentEvent {
  id: string;
  shipment_id: string;
  event_code: string;
  source: 'MANUAL' | 'CARRIER_API' | 'GPS' | 'DRIVER_APP' | 'WEBHOOK';
  location_name?: string;
  latitude?: number;
  longitude?: number;
  occurred_at: string;
  received_at: string;
  raw_payload?: Record<string, any>;
}

export const defaultShipmentEvents: ShipmentEvent[] = [
  { id: 'evt-001', shipment_id: 'shp-001', event_code: 'CARGO_GATE_OUT', source: 'DRIVER_APP', location_name: 'Tarapur Factory Gate', latitude: 19.8028, longitude: 72.7483, occurred_at: '2026-11-24T06:20:00Z', received_at: '2026-11-24T06:21:05Z', raw_payload: { driver_id: 'drv-001' } }
];
