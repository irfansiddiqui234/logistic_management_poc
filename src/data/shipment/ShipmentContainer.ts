export interface ShipmentContainer {
  id: string;
  shipment_id: string;
  container_no: string;
  container_type: string;
  seal_no?: string;
  gross_weight_kg: number;
  temperature_setpoint_c?: number;
}

export const defaultShipmentContainers: ShipmentContainer[] = [
  { id: 'cnt-001', shipment_id: 'shp-001', container_no: 'MSKU4912041', container_type: '40HC', seal_no: 'ML-IN-88910', gross_weight_kg: 22100.00 },
  { id: 'cnt-002', shipment_id: 'shp-001', container_no: 'MSKU4912057', container_type: '40HC', seal_no: 'ML-IN-88911', gross_weight_kg: 21950.00 }
];
