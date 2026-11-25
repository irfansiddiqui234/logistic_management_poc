export interface BookingCargo {
  id: string;
  booking_id: string;
  description: string;
  hs_code?: string;
  pieces: number;
  weight_kg: number;
  volume_cbm: number;
  dg_class?: string;
}

export const defaultBookingCargos: BookingCargo[] = [
  { id: 'bcgo-001', booking_id: 'bk-001', description: '4 x 40HC Prime Hot Rolled Coils Grade A36', hs_code: '7208.38.00', pieces: 4, weight_kg: 88000.00, volume_cbm: 140.00 }
];
