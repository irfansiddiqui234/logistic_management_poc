import { TransportMode } from '../types';

export interface BookingLeg {
  id: string;
  booking_id: string;
  sequence: number;
  mode: TransportMode;
  origin_port_code: string;
  destination_port_code: string;
  carrier_vendor_id?: string;
  voyage_or_flight_no?: string;
  etd?: string;
  eta?: string;
}

export const defaultBookingLegs: BookingLeg[] = [
  { id: 'bl-001', booking_id: 'bk-001', sequence: 1, mode: 'road', origin_port_code: 'IN-TARAPUR', destination_port_code: 'INBOM', carrier_vendor_id: 'vend-003', etd: '2026-11-26T06:00:00Z', eta: '2026-11-26T18:00:00Z' },
  { id: 'bl-002', booking_id: 'bk-001', sequence: 2, mode: 'sea', origin_port_code: 'INBOM', destination_port_code: 'AEJEA', carrier_vendor_id: 'vend-001', voyage_or_flight_no: 'MAERSK IBERIA / V.2604W', etd: '2026-11-28T18:00:00Z', eta: '2026-12-05T06:00:00Z' }
];
