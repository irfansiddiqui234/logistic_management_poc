export interface ShipmentPackage {
  id: string;
  shipment_id: string;
  booking_cargo_id?: string;
  barcode: string;
  weight_kg: number;
  length_cm?: number;
  width_cm?: number;
  height_cm?: number;
}

export const defaultShipmentPackages: ShipmentPackage[] = [
  { id: 'pkg-001', shipment_id: 'shp-001', booking_cargo_id: 'bcgo-001', barcode: 'PKG-APX-8801', weight_kg: 22000.00, length_cm: 1200, width_cm: 235, height_cm: 269 }
];
